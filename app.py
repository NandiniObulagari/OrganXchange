import http.server
import socketserver
from urllib.parse import parse_qs
from fpdf import FPDF
import json

PORT = 8000

class PDF(FPDF):
    def header(self):
        self.set_font('Arial', 'B', 12)
        self.cell(0, 10, 'Organ Donation Eligibility Certificate', 0, 1, 'C')

    def footer(self):
        self.set_y(-15)
        self.set_font('Arial', 'I', 8)
        self.cell(0, 10, f'Page {self.page_no()}', 0, 0, 'C')

    def add_certificate_content(self, user_id, eligibility):
        self.set_font('Arial', '', 12)
        self.ln(10)
        self.cell(0, 10, f'User ID: {user_id}', 0, 1)
        self.cell(0, 10, f'Eligibility: {eligibility}', 0, 1)

class MyHandler(http.server.SimpleHTTPRequestHandler):
    def do_POST(self):
        if self.path == '/submit_report':
            content_length = int(self.headers['Content-Length'])
            post_data = self.rfile.read(content_length)
            data = parse_qs(post_data.decode('utf-8'))

            doctor_id = data.get('doctor_id', [''])[0]
            user_id = data.get('user_id', [''])[0]
            organ = data.get('organ', [''])[0]
            remark = data.get('remark', [''])[0]

            eligibility = "Eligible" if 'fit' in remark.lower() else "Not Eligible"

            pdf = PDF()
            pdf.add_page()
            pdf.add_certificate_content(user_id, eligibility)
            pdf_file = f"{user_id}_eligibility_certificate.pdf"
            pdf.output(pdf_file)

            response = {
                'message': f"Report submitted. User {user_id} is {eligibility} to donate {organ}.",
                'certificate_url': f"/{pdf_file}"
            }

            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.end_headers()
            self.wfile.write(json.dumps(response).encode())

if __name__ == "__main__":
    handler = MyHandler
    httpd = socketserver.TCPServer(("", PORT), handler)
    print("Serving at port", PORT)
    httpd.serve_forever()
