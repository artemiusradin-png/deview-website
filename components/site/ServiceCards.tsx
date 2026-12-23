import Image from "next/image";
import Link from "@/components/SiteLink";
import { T } from "@/lib/i18n/locale-context";
import { SERVICE_VISUALS } from "@/lib/service-visuals";
import { NAV_ALL_SERVICES } from "@/lib/site-nav";
import { Arrow } from "./ui";
import styles from "./service-cards.module.css";

/** Every service as a picture with its name and one line. */
export function ServiceCards({ except }: { except?: string }) {
  return (
    <ul className={styles.cards}>
      {NAV_ALL_SERVICES.filter((service) => service.id !== except).map((service) => (
        <li key={service.id} id={service.id}>
          <Link href={`/en${service.href}`}>
            <span className={styles.image} data-wipe=""><Image src={SERVICE_VISUALS[service.id]?.image ?? "/images/services/web-jetfans-en.webp"} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 480px" /></span>
            <h3><T>{service.name}</T> <Arrow /></h3>
            <p><T>{service.title}</T></p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
