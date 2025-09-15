function Footer() {
  return (
    <footer className="border-top py-3 mt-5">
      <div className="container container-narrow d-flex justify-content-between">
        <small className="text-muted">
          © {new Date().getFullYear()} Student Task Manager
        </small>
        <small className="text-muted">Built with React + Bootstrap</small>
      </div>
    </footer>
  );
}

export default Footer;
