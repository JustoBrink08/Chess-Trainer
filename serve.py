#!/usr/bin/env python3
"""Single-command localhost launcher for ChessReps."""

import functools
import http.server
import os
import sys
import threading
import webbrowser


class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def log_message(self, format, *args):
        # Keep terminal output quiet unless an error occurs
        if args and str(args[1]).startswith(("4", "5")):
            super().log_message(format, *args)


def find_server(directory, start_port=8000):
    handler = functools.partial(NoCacheHandler, directory=directory)
    for port in range(start_port, start_port + 20):
        try:
            return http.server.ThreadingHTTPServer(("127.0.0.1", port), handler), port
        except OSError:
            continue
    raise RuntimeError("No free port available in 8000-8019")


def main():
    root = os.path.dirname(os.path.abspath(__file__))
    no_open = "--no-open" in sys.argv
    server, port = find_server(root)
    url = f"http://localhost:{port}"
    print(f"ChessReps running at {url} (Ctrl+C to stop)", flush=True)

    if not no_open:
        threading.Timer(0.35, lambda: webbrowser.open(url)).start()

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopped.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
