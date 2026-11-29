import { Button, ButtonGroup } from '../components/Button';
import { booking, routes } from '../data/site';
import '../components/LegalPage.css';

/** Shown for unknown URLs. Vercel serves dist/404.html for them with HTTP 404, and the app renders this page. */
export default function NotFound() {
  return (
    <section className="legal-hero bg-navy tone-dark">
      <p className="eyebrow">Error 404</p>
      <h1 className="title legal-hero__title">This Page Doesn’t Exist.</h1>
      <p className="legal-hero__updated">The link may be broken or the page may have moved.</p>
      <ButtonGroup>
        <Button variant="ivory" to={routes.home} blockOnMobile>
          Back to Home
        </Button>
        <Button variant="outline" to={booking.href} blockOnMobile>
          {booking.label}
        </Button>
      </ButtonGroup>
    </section>
  );
}
