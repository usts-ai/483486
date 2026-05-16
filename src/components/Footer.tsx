import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGraduationCap,
  faShareNodes,
  faGlobe,
  faEnvelope,
  faRss,
} from "@fortawesome/free-solid-svg-icons";

const footerLinks = [
  { label: "Mentions legales", href: "#" },
  { label: "Politique de confidentialite", href: "#" },
  { label: "CGU", href: "#" },
  { label: "Support", href: "#" },
];

const socialLinks = [
  { icon: faShareNodes, label: "Reseaux sociaux", color: "#00AEEF" },
  { icon: faGlobe, label: "Site web", color: "#66BB6A" },
  { icon: faEnvelope, label: "Contact", color: "#FFD700" },
  { icon: faRss, label: "Actualites", color: "#7B1FA2" },
];

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="mt-8 border-t border-[#002D62]/10 bg-[#002D62] text-white"
    >
      <motion.div className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-10">
        <div className="grid gap-8 md:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="mb-4 flex items-center gap-3">
              <motion.div
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#00AEEF] to-[#66BB6A]"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <FontAwesomeIcon icon={faGraduationCap} />
              </motion.div>
              <motion.div>
                <p className="font-bold">EduERP</p>
                <p className="text-xs text-white/60">ERP scolaire associatif</p>
              </motion.div>
            </div>
            <p className="text-sm leading-relaxed text-white/70">
              Plateforme moderne de gestion pedagogique et administrative pour
              associations scolaires. Simplifiez, professionnalisez, communiquez.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-[#00AEEF]">
              Liens utiles
            </h4>
            <ul className="space-y-2">
              {footerLinks.map((link, i) => (
                <motion.li key={link.label} whileHover={{ x: 6 }}>
                  <motion.a
                    href={link.href}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.15 + i * 0.05 }}
                    className="text-sm text-white/70 transition-colors hover:text-[#00AEEF]"
                  >
                    {link.label}
                  </motion.a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-[#00AEEF]">
              Suivez-nous
            </h4>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href="#"
                  aria-label={social.label}
                  whileHover={{ scale: 1.15, y: -4 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 transition-colors hover:bg-white/20"
                  style={{ color: social.color }}
                >
                  <FontAwesomeIcon icon={social.icon} />
                </motion.a>
              ))}
            </div>
            <p className="mt-4 text-xs text-white/50">
              Securite HTTPS - MFA - RBAC integres
            </p>
          </motion.div>
        </div>

        <motion.div
          className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-center text-xs text-white/50 sm:flex-row sm:text-left"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p>2026 EduERP. Tous droits reserves. Demo visuelle.</p>
          <motion.p
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            Propulse par React 19 + TypeScript
          </motion.p>
        </motion.div>
      </motion.div>
    </motion.footer>
  );
}
