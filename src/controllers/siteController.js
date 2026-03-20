const { services: servicesCatalog, getServiceBySlug } = require('../data/services');

function renderPage(req, res, page, title, extra = {}) {
  return res.render('layouts/main', {
    page,
    title,
    currentPath: req.path,
    ...extra
  });
}

function home(req, res) {
  return renderPage(req, res, 'home', 'Ministry of Digital | Corporate Solutions', {
    featuredServices: servicesCatalog.slice(0, 3)
  });
}

function about(req, res) {
  return renderPage(req, res, 'about', 'About | Ministry of Digital');
}

function services(req, res) {
  return renderPage(req, res, 'services', 'Services | Ministry of Digital', {
    services: servicesCatalog
  });
}

function serviceDetail(req, res) {
  const service = getServiceBySlug(req.params.slug);

  if (!service) {
    return res.status(404).render('layouts/main', {
      page: '404',
      title: 'Service Not Found | Ministry of Digital',
      currentPath: req.path
    });
  }

  return renderPage(req, res, 'service-detail', `${service.title} | Ministry of Digital`, {
    service
  });
}

function contact(req, res) {
  return renderPage(req, res, 'contact', 'Contact | Ministry of Digital');
}

module.exports = {
  home,
  about,
  services,
  serviceDetail,
  contact
};
