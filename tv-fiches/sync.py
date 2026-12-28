#!/usr/bin/env python3
"""Synchronisation unidirectionnelle des seules fiches historiques illustrées."""
import argparse, contextlib, datetime as dt, fcntl, hashlib, json, os, re, shlex, shutil, struct, subprocess, sys, tempfile, urllib.request, zlib
from pathlib import Path

BASE = "https://raw.githubusercontent.com/Nantuko888/cs-consenvoye-portail/main/tv-fiches/"
APP = Path.home() / "ecran-consenvoye"
MARKER = "# CS-CONSENVOYE-FICHES-GITHUB"
LIMIT = 12 * 1024 * 1024
DATE = re.compile(r"\d{2}-\d{2}\Z")
SHA = re.compile(r"[a-f0-9]{64}\Z")
NAME = re.compile(r"images/[a-z0-9][a-z0-9-]{0,80}\.png\Z")

def download(path, limit):
    req = urllib.request.Request(BASE + path, headers={"User-Agent":"CS-Consenvoye-TV/1", "Cache-Control":"no-cache"})
    with urllib.request.urlopen(req, timeout=30) as resp:
        data = resp.read(limit+1)
    if len(data) > limit:
        raise ValueError("Fichier distant trop volumineux")
    return data

def atomic(path, content):
    fd, name = tempfile.mkstemp(prefix=".cs-tv-", dir=path.parent)
    try:
        with os.fdopen(fd, "wb") as stream:
            stream.write(content); stream.flush(); os.fsync(stream.fileno())
        os.chmod(name, 0o644)
        os.replace(name, path)
    finally:
        if os.path.exists(name): os.unlink(name)

def validate_png(data):
    if data[:8] != b"\x89PNG\r\n\x1a\n": raise ValueError("Image non PNG")
    pos=8; image=False; end=False
    while pos+12 <= len(data):
        size, kind = struct.unpack(">I4s", data[pos:pos+8])
        if size > LIMIT or pos+12+size > len(data): raise ValueError("PNG tronqué")
        body = data[pos+8:pos+8+size]
        crc, = struct.unpack(">I",data[pos+8+size:pos+12+size])
        if zlib.crc32(kind+body) & 0xffffffff != crc: raise ValueError("PNG corrompu")
        if pos==8:
            if kind!=b"IHDR" or size!=13: raise ValueError("En-tête PNG invalide")
            w,h=struct.unpack(">II",body[:8])
            if not (800 <= w <= 3840 and 450 <= h <= 2160 and abs(w/h-16/9)<0.025): raise ValueError("Format TV paysage 16:9 requis")
        if kind==b"IDAT": image=True
        pos+=12+size
        if kind==b"IEND":
            end=True; break
    if not (image and end and pos==len(data)): raise ValueError("PNG incomplet")

def manifest(fetch):
    m=json.loads(fetch("manifest.json", 384*1024))
    if m.get("version")!=1 or not isinstance(m.get("fiches"),list) or len(m["fiches"])>366: raise ValueError("Manifeste invalide")
    seen=set()
    for c in m["fiches"]:
        date=c.get("date_affichage","")
        if not DATE.fullmatch(date): raise ValueError("Date invalide")
        dt.date.fromisoformat("2000-"+date)
        if date in seen: raise ValueError("Date en double : "+date)
        seen.add(date)
        if not NAME.fullmatch(c.get("fichier","")) or not SHA.fullmatch(c.get("sha256","")): raise ValueError("Fichier ou empreinte invalide")
        if not isinstance(c.get("titre"),str) or not 1<=len(c["titre"])<=200: raise ValueError("Titre invalide")
    return m["fiches"]

def sync(app, fetch=download, dry_run=False):
    catalog=app/"diaporama_fiches.json"
    if not catalog.is_file() or catalog.is_symlink(): raise ValueError("Catalogue local introuvable ou lien symbolique : "+str(catalog))
    with (app/".cs-tv-sync.lock").open("a") as lock:
        fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
        original=catalog.read_bytes()
        doc=json.loads(original)
        if not isinstance(doc,dict) or not isinstance(doc.get("fiches"),list) or not all(isinstance(x,dict) for x in doc["fiches"]):
            raise ValueError("Structure du catalogue non reconnue")
        cards=manifest(fetch)
        added=updated=skipped=0; assets={}
        for c in cards:
            date=c["date_affichage"]; ident="github-histoire-"+date
            owned=[(i,x) for i,x in enumerate(doc["fiches"]) if x.get("id")==ident]
            if len(owned)>1: raise ValueError("Identifiant local en double")
            # Les entrées historiques existantes restent prioritaires.
            conflicts=[x for x in doc["fiches"] if x.get("date_affichage")==date and x.get("id")!=ident and x.get("categorie") in ("histoire","commemorations")]
            if conflicts: skipped+=1; continue
            local="github-histoire-"+date+"-"+c["sha256"][:16]+".png"
            target=app/local
            if target.is_symlink(): raise ValueError("Lien symbolique refusé : "+local)
            row={"id":ident,"categorie":"histoire","titre":c["titre"],"texte":"","image":"/"+local,"actif":True,"debut":"","fin":"","date_affichage":date}
            if target.exists() and hashlib.sha256(target.read_bytes()).hexdigest()==c["sha256"]:
                pass
            else:
                if target.exists(): raise ValueError("Image locale existante inattendue : "+local)
                payload=fetch(c["fichier"],LIMIT)
                if hashlib.sha256(payload).hexdigest()!=c["sha256"]: raise ValueError("Empreinte invalide : "+date)
                validate_png(payload); assets[target]=payload
            if owned:
                i,old=owned[0]
                # Ne pas réactiver une fiche volontairement désactivée sur place.
                row["actif"]=old.get("actif",True)
                if row!=old: doc["fiches"][i]=row; updated+=1
            else: doc["fiches"].append(row); added+=1
        if dry_run: return added,updated,skipped
        if catalog.read_bytes()!=original: raise ValueError("Catalogue modifié pendant la synchronisation ; réessai ultérieur")
        # Installer les images d'abord. Une interruption ne peut pas créer de référence à une image absente.
        for target,payload in assets.items(): atomic(target,payload)
        if added or updated:
            if catalog.read_bytes()!=original: raise ValueError("Catalogue modifié ; aucune fiche écrasée")
            stamp=dt.datetime.now().strftime("%Y%m%d-%H%M%S-%f")
            backup_dir=Path.home()/".local/state/cs-tv-sync/backups"
            backup_dir.mkdir(parents=True,exist_ok=True)
            atomic(backup_dir/("diaporama_fiches-"+stamp+".json"),original)
            atomic(catalog,(json.dumps(doc,ensure_ascii=False,indent=2)+"\n").encode())
        return added,updated,skipped

def install():
    script=Path(__file__).resolve()
    env=dict(os.environ,LC_ALL="C")
    old=subprocess.run(["crontab","-l"],text=True,capture_output=True,env=env)
    if old.returncode and "no crontab for" not in old.stderr.lower():
        raise RuntimeError(old.stderr.strip() or "Impossible de lire la crontab")
    lines=[line for line in old.stdout.splitlines() if MARKER not in line]
    log=Path.home()/".local/state/cs-tv-sync/sync.log"; log.parent.mkdir(parents=True,exist_ok=True)
    lines.append("17 * * * * "+shlex.quote(sys.executable)+" "+shlex.quote(str(script))+" --quiet >> "+shlex.quote(str(log))+" 2>&1 "+MARKER)
    subprocess.run(["crontab","-"],input="\n".join(lines)+"\n",text=True,check=True,env=env)

def main():
    parser=argparse.ArgumentParser()
    parser.add_argument("--check",action="store_true",help="Tester sans modifier les fiches")
    parser.add_argument("--install",action="store_true",help="Installer le rappel horaire, après validation")
    parser.add_argument("--quiet",action="store_true")
    args=parser.parse_args()
    try:
        a,u,s=sync(APP,dry_run=args.check or args.install)
        if args.install:
            install()
            a,u,s=sync(APP)
            print("Synchronisation horaire installée (minute 17).")
        if not args.quiet or a or u:
            print(f"Fiches : {a} ajout(s), {u} mise(s) à jour, {s} date(s) déjà présente(s).")
        return 0
    except Exception as e:
        print("Synchronisation interrompue : "+str(e),file=sys.stderr)
        return 1

if __name__=="__main__": raise SystemExit(main())
