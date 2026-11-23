"""Servidor local para ver la web mientras se edita, SIN caché del navegador
(así siempre ves los últimos cambios al recargar).

Uso, desde la carpeta del proyecto:
    python tools/servidor.py          → http://localhost:8765
"""
import http.server, functools, os, sys

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8765
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

class NoCache(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, must-revalidate")
        self.send_header("Expires", "0")
        super().end_headers()

    def log_message(self, *args):
        pass

handler = functools.partial(NoCache, directory=ROOT)
print(f"Web en http://localhost:{PORT}  (Ctrl+C para parar)")
http.server.ThreadingHTTPServer(("", PORT), handler).serve_forever()
