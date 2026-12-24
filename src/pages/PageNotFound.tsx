import Container from "../components/ui/Container";
import Button from "../components/ui/Button";

export default function PageNotFound() {
  return (
    <section className="section">
      <Container className="flex flex-col items-center gap-8 text-center">
        <h1 className="max-w-4xl text-4xl font-extrabold tracking-tight sm:text-6xl">
          The Page you&rsquo;re looking for can&rsquo;t be found.
        </h1>
        <Button to="/" variant="primary" pill>
          Back to home
        </Button>
      </Container>
    </section>
  );
}
