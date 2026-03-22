export const certificateHTML = ({ name, course, certificateId, issuedAt }) => `
<!DOCTYPE html>
<html>
<head>
  <style>
    body {
      font-family: "Georgia", serif;
      text-align: center;
      padding: 50px;
      border: 10px solid #2c3e50;
    }
    h1 { font-size: 40px; margin-bottom: 10px; }
    h2 { font-size: 28px; margin: 20px 0; }
    p  { font-size: 18px; }
    .id { margin-top: 30px; font-size: 14px; color: gray; }
  </style>
</head>
<body>
  <h1>Certificate of Completion</h1>
  <p>This is to certify that</p>

  <h2>${name}</h2>

  <p>has successfully completed the course</p>

  <h2>${course}</h2>

  <p>Issued on ${issuedAt}</p>
  
   <!-- QR CODE -->
  <div class="qr">
    <img src="${qrCode}" width="120" />
  </div>

  <div class="id">
    Certificate ID: ${certificateId}
  </div>
</body>
</html>
`;
