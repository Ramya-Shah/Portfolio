import ContactView from "./ContactView";
import { pageMetadata, pages } from "../site";

export const metadata = pageMetadata("/contact", pages.contact.title, pages.contact.description);

export default function Contact() {
  return <ContactView />;
}
