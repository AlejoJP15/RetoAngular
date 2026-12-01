const http = require('http');

const PORT = 3002;

const products = [
  { id: 'trj-crd', name: 'Tarjetas de Crédito', description: 'Tarjeta de consumo bajo la modalidad de crédito', logo: 'https://www.visa.com.ec/dam/VCOM/regional/lac/SPA/Default/Pay%20With%20Visa/Tarjetas/visa-signature-400x225.jpg', date_release: '2025-02-01', date_revision: '2026-02-01' },
  { id: 'cta-aho', name: 'Cuenta de Ahorros', description: 'Cuenta para ahorrar con rendimiento mensual', logo: '', date_release: '2025-03-15', date_revision: '2026-03-15' },
  { id: 'cta-cte', name: 'Cuenta Corriente', description: 'Cuenta para manejo de cheques y pagos', logo: '', date_release: '2025-04-01', date_revision: '2026-04-01' },
  { id: 'inv-plz', name: 'Inversión a Plazo', description: 'Depósito a plazo fijo con tasa preferencial', logo: '', date_release: '2025-05-10', date_revision: '2026-05-10' },
  { id: 'prs-con', name: 'Préstamo de Consumo', description: 'Crédito para gastos personales a corto plazo', logo: '', date_release: '2025-06-01', date_revision: '2026-06-01' },
  { id: 'prs-hip', name: 'Préstamo Hipotecario', description: 'Financiamiento para compra de vivienda', logo: '', date_release: '2025-07-20', date_revision: '2026-07-20' },
  { id: 'seg-vid', name: 'Seguro de Vida', description: 'Protección financiera para tu familia', logo: '', date_release: '2025-08-01', date_revision: '2026-08-01' },
  { id: 'trj-deb', name: 'Tarjeta de Débito', description: 'Tarjeta asociada a tu cuenta de ahorros', logo: '', date_release: '2025-09-05', date_revision: '2026-09-05' },
  { id: 'cre-aut', name: 'Crédito Automotriz', description: 'Financiamiento para la compra de vehículo', logo: '', date_release: '2025-10-01', date_revision: '2026-10-01' },
  { id: 'seg-veh', name: 'Seguro Vehicular', description: 'Cobertura completa para tu vehículo', logo: '', date_release: '2025-11-11', date_revision: '2026-11-11' },
  { id: 'cta-inf', name: 'Cuenta Infantil', description: 'Cuenta de ahorro para niños y jóvenes', logo: '', date_release: '2025-12-01', date_revision: '2026-12-01' },
  { id: 'mic-cre', name: 'Microcrédito', description: 'Crédito para emprendedores y negocios', logo: '', date_release: '2026-01-15', date_revision: '2027-01-15' },
];

const sendJson = (res, status, body) => {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(body));
};

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (req.method === 'GET' && url.pathname === '/bp/products') {
    if (!req.headers['authorid']) {
      return sendJson(res, 400, { message: "Header 'authorId' is missing" });
    }
    return sendJson(res, 200, products);
  }

  sendJson(res, 404, { message: 'Not found' });
});

server.listen(PORT, () => console.log(`Mock API corriendo en http://localhost:${PORT}`));