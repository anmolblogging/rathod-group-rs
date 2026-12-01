import Link from "next/link";
import { PageHeading } from "@/components/PageHeading";

export default function NotFound() {
  return (
    <>
      <PageHeading label="404" title={["Page", "not found."]} description="The page you are looking for does not exist or has moved." />
      <section className="section page-top">
        <div className="wrap">
          <Link className="btn btn--solid" href="/">Back to home</Link>
        </div>
      </section>
    </>
  );
}
