if (window.location.hostname === 'satcalcpro.dpdns.org') {
  window.location.replace(
    'https://satcalcpro.com' +
      window.location.pathname +
      window.location.search +
      window.location.hash,
  );
}
