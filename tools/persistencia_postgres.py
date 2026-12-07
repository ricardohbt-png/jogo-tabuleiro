#!/usr/bin/env python3
"""Backup local e importacao sem sobrescrita da loja Postgres.

LFH_DB_URL deve vir do ambiente; o valor nunca e impresso.
"""
import argparse
import datetime
import gzip
import json
import os
import sys
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if ROOT not in sys.path:
    sys.path.insert(0, ROOT)

from server import AdaptadorArquivo, AdaptadorPostgres, COLECOES, BASE_DIR


def _dsn():
    value = os.environ.get("LFH_DB_URL", "").strip()
    if not value:
        raise RuntimeError("Defina LFH_DB_URL no ambiente antes de executar esta ferramenta.")
    return value


def _resumo(docs):
    return {colecao: len(docs.get(colecao, {})) for colecao in COLECOES}


def exportar_backup(destino):
    docs = AdaptadorPostgres(_dsn()).carregar_tudo()
    pacote = {
        "format": "legends-for-hire-documents-v1",
        "exported_at": datetime.datetime.now(datetime.timezone.utc).isoformat(),
        "collections": docs,
    }
    os.makedirs(destino, exist_ok=True)
    nome = "persistencia-" + datetime.datetime.now(datetime.timezone.utc).strftime("%Y%m%dT%H%M%SZ") + ".json.gz"
    caminho = os.path.join(destino, nome)
    fd, temporario = tempfile.mkstemp(prefix=".persistencia-", suffix=".tmp", dir=destino)
    try:
        with os.fdopen(fd, "wb") as arquivo:
            with gzip.GzipFile(fileobj=arquivo, mode="wb", mtime=0) as comprimido:
                comprimido.write(json.dumps(pacote, ensure_ascii=False, separators=(",", ":")).encode("utf-8"))
        os.replace(temporario, caminho)
    except Exception:
        try:
            os.remove(temporario)
        except OSError:
            pass
        raise
    print("Backup criado:", os.path.abspath(caminho))
    print("Documentos:", json.dumps(_resumo(docs), ensure_ascii=False, sort_keys=True))
    print("O arquivo inclui hashes de senha e dados das campanhas; mantenha-o em local privado.")


def importar_arquivos(origem, aplicar):
    fonte = AdaptadorArquivo(os.path.abspath(origem)).carregar_tudo()
    dsn = _dsn()
    try:
        import psycopg
        from psycopg.types.json import Jsonb
    except ImportError:
        raise RuntimeError("Instale a dependencia psycopg[binary] para importar os dados.") from None

    destino = AdaptadorPostgres(dsn)
    atuais = destino.carregar_tudo()
    novos = []
    existentes = 0
    for colecao in COLECOES:
        for chave, documento in fonte.get(colecao, {}).items():
            if chave in atuais.get(colecao, {}):
                existentes += 1
                continue
            novos.append((colecao, chave, Jsonb(documento)))

    print("Origem:", os.path.abspath(origem))
    print("Disponiveis:", json.dumps(_resumo(fonte), ensure_ascii=False, sort_keys=True))
    print(f"Novos: {len(novos)}; chaves ja existentes preservadas: {existentes}.")
    if not aplicar:
        print("Previa apenas. Para importar os documentos ausentes, repita com --aplicar.")
        return
    if not novos:
        print("Nenhum documento novo para importar.")
        return

    try:
        with psycopg.connect(dsn, connect_timeout=10) as conn:
            with conn.cursor() as cur:
                cur.executemany(
                    """INSERT INTO documentos (colecao, chave, json)
                       VALUES (%s, %s, %s)
                       ON CONFLICT (colecao, chave) DO NOTHING""",
                    novos,
                )
    except Exception as exc:
        raise RuntimeError(f"Importacao falhou ({type(exc).__name__}); nenhum documento foi confirmado.") from None
    print("Importacao concluida sem substituir documentos existentes.")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    sub = parser.add_subparsers(dest="acao", required=True)
    backup = sub.add_parser("backup", help="exporta uma copia comprimida do Postgres")
    backup.add_argument("--destino", default=os.path.join(BASE_DIR, ".backups", "persistencia"))
    migrar = sub.add_parser("importar-arquivos", help="importa arquivos JSON ausentes, sem sobrescrever")
    migrar.add_argument("origem", help="raiz com accounts/, savegames/, groups/ e savegame_points/")
    migrar.add_argument("--aplicar", action="store_true", help="confirma a importacao apos a previa")
    args = parser.parse_args()
    if args.acao == "backup":
        exportar_backup(args.destino)
    else:
        importar_arquivos(args.origem, args.aplicar)


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"ERRO: {exc}", file=sys.stderr)
        raise SystemExit(1)
