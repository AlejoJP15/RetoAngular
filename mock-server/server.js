// Mock de la API de productos financieros (la URL del documento ya no está disponible).
// Replica el contrato del PDF. Los datos viven en memoria.
const http = require('http');

const PORT = 3002;

let products = [
  { id: 'trj-crd', name: 'Tarjetas de Crédito', description: 'Tarjeta de consumo bajo la modalidad de crédito', logo: '', date_release: '2025-02-01', date_revision: '2026-02-01' },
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

const readBody = (req) =>
  new Promise((resolve) => {
    let data = '';
    req.on('data', (chunk) => (data += chunk));
    req.on('end', () => {
      try { resolve(JSON.parse(data || '{}')); } catch { resolve({}); }
    });
  });

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const id = url.searchParams.get('id');

  // Verificación de ID (según el PDF no requiere authorId)
  if (req.method === 'GET' && url.pathname === '/bp/products/verification') {
    return sendJson(res, 200, products.some((p) => p.id === id));
  }

  if (url.pathname !== '/bp/products') {
    return sendJson(res, 404, { message: 'Not found' });
  }

  if (!req.headers['authorid']) {
    return sendJson(res, 400, { message: "Header 'authorId' is missing" });
  }

  switch (req.method) {
    case 'GET':
      return sendJson(res, 200, products);

    case 'POST': {
      const product = await readBody(req);
      products.push(product);
      return sendJson(res, 200, product);
    }

    case 'PUT': {
      const product = await readBody(req);
      const index = products.findIndex((p) => p.id === product.id);
      if (index === -1) return sendJson(res, 404, { message: 'Not product found with that id' });
      products[index] = product;
      return sendJson(res, 200, product);
    }

    case 'DELETE': {
      const exists = products.some((p) => p.id === id);
      if (!exists) return sendJson(res, 404, { message: 'Not product found with that id' });
      products = products.filter((p) => p.id !== id);
      return sendJson(res, 200, { message: 'Product successfully removed' });
    }

    default:
      return sendJson(res, 405, { message: 'Method not allowed' });
  }
});

server.listen(PORT, () => console.log(`Mock API corriendo en http://localhost:${PORT}`));