"use client";

import React, { useState } from "react";
import Link from "next/link";
import { toast } from "react-toastify";
import { getApiBaseUrl } from "../../utils/api";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircle, faSun } from "@fortawesome/free-solid-svg-icons";
import Button from "../common/Button";
import CustomHr from "../common/CustomHr";
import Logo from "../common/Logo";
import {
  faDiscord,
  faFacebook,
  faInstagram,
  faLinkedin,
  faTelegram,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";

const navigationItems = [
  {
    title: "Product",
    items: [
      {
        name: "SolidityShield",
        to: "/blockchain-security/smart-contract-security-audit",
      },
      {
        name: "SecureWatch",
        to: "/real-time-blockchain-threat-monitoring",
      },
      {
        name: "SecureCMS",
        to: "/dpdp-compliance-platform",
      },
      {
        name: "Secure e-Sign",
        to: "/digital-signature-platform",
      },
      {
        name: "CookieHub",
        to: "/cookie-hub",
      },
      {
        name: "AuditExpress",
        to: "/audit-express",
      },
      {
        name: "SecureTrace",
        to: "/ai-blockchain-investigation-platform",
      },
      {
        name: "SecurePad",
        to: "/tokenization-platform",
      },
      {
        name: "PQCSuite",
        to: "/post-quantum-cryptography-platform",
      },
      {
        name: "QuantumVault",
        to: "/enterprise-hsm-key-management-platform",
      },
      {
        name: "SecureX-DID",
        to: "/self-sovereign-identity",
      },
      {
        name: "SecureX-ID",
        to: "/web3-identity-and-aml-compliance-platform",
      },
    ],
  },
  {
    title: "Services",
    items: [
      {
        name: "Audit",
        to: "/smart-contract-audit",
      },
      {
        name: "Security",
        to: "/web3-security",
      },
      {
        name: "PQC Migration as a Service",
        to: "/pqc-migration-as-a-service",
      },
      {
        name: "Encryption as a Service",
        to: "/encryption-as-a-service",
      },
      {
        name: "Regulatory Solutions",
        to: "/crypto-aml-compliance-platform",
      },
      {
        name: "Training & Education",
        to: "/blockchain-web3-training-academy",
      },
    ],
  },
  {
    title: "Company",
    items: [
      {
        name: "About Us",
        to: "/about",
      },
      {
        name: "Authors",
        to: "/authors",
      },
      {
        name: "Media",
        to: "/media",
      },
      {
        name: "Careers",
        to: "/careers",
      },
      {
        name: "Contact Us",
        to: "https://securedapp.gitbook.io/securedapp-launchpad/contact-us",
      },
    ],
  },
  {
    title: "Resources",
    items: [
      {
        name: "Blogs",
        to: "https://blog.securedapp.io",
      },
      {
        name: "Audits",
        to: "/audits",
      },
      {
        name: "Vulnerabilities",
        to: "/solidity-smart-contract-vulnerabilities",
      },
      {
        name: "Github",
        to: "https://github.com/securedapp-github",
      },
      // {
      //   name: "Referral",
      //   to: "",
      // },
      {
        name: "SecureCMS Privacy Policy",
        to: "/privacy-policy",
      },
      {
        name: "SecureCMS Terms of Service",
        to: "/terms-of-service",
      },
      {
        name: "Workplace Policy",
        to: "https://securedapp.gitbook.io/securedapp-launchpad/workplace-policy",
      },
      {
        name: "Shipping & Delivery Policy",
        to: "https://securedapp.gitbook.io/securedapp-launchpad/shipping-and-delivery-policy",
      },
      {
        name: "Pricing Policy",
        to: "https://securedapp.gitbook.io/securedapp-launchpad/pricing-policy",
      },
      {
        name: "Cancellation & Refunds",
        to: "https://securedapp.gitbook.io/securedapp-launchpad/cancellation-and-refund-policy",
      },
      {
        name: "Whitepaper",
        to: "https://securedapp.gitbook.io/securedapp-launchpad",
      },
      // {
      //   name: "Research Reports",
      //   to: "",
      // },
    ],
  },
];

const socials = [
  {
    to: "https://discord.com/invite/pqDC8ddnYQ",
    icon: <FontAwesomeIcon size="xl" icon={faDiscord} />,
    label: "SecureDApp on Discord",
  },
  {
    to: "https://x.com/secure_dapp",
    icon: <svg
      width="20"
      height="20"
      className="text-3xl text-black dark:text-white hover:text-green-500"
      viewBox="0 0 1200 1227"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M714.163 519.284L1160.89 0H1055.03L667.137 450.887L357.328 0H0L468.492 681.821L0 1226.37H105.866L515.491 750.218L842.672 1226.37H1200L714.137 519.284H714.163ZM569.165 687.828L521.697 619.934L144.011 79.6944H306.615L611.412 515.685L658.88 583.579L1055.08 1150.3H892.476L569.165 687.854V687.828Z"
        fill="currentColor"
      />
    </svg>
    ,
    label: "SecureDApp on X (Twitter)",
  },
  {
    to: "https://www.linkedin.com/company/securedapp/",
    icon: <FontAwesomeIcon size="xl" icon={faLinkedin} />,
    label: "SecureDApp on LinkedIn",
  },
  {
    to: "https://telegram.me/securedappcommunity",
    icon: <FontAwesomeIcon size="xl" icon={faTelegram} />,
    label: "SecureDApp on Telegram",
  },
];

const Footer = () => {
  const [email, setEmail] = useState("");
  function subscribe() {
    if (email.length === 0) {
      toast("Please enter your email");
    } else if (!/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email)) {
      toast.error("Invalid Email");
    } else {
      try {
        fetch(`${getApiBaseUrl()}/addSecurewatchUser`, {
          method: "POST",
          body: JSON.stringify({
            mail: email,
          }),
        })
          .then((res) => {
            if (res.status) {
              toast.success("Succesfully Subscribed!");
              setEmail("");
            } else {
              toast.error("Unexpected error! Try again.");
            }
          })
          .catch((err) => {
            toast.error("Unexpected error! Try again.");
          });
      } catch (error) {
        console.log(error);
        toast.error("Unexpected error! Try again.");
      }
    }
  }
  return (
    <div className="footer">
      <div className="footer-newsletter">
        <div className="footer-newsletter-left">
          <div className="text-lg font-bold">Join our newsletter</div>
          <div className="font-light">Stay up to date with latest news and updates from SecureDApp</div>
        </div>
        <div className="footer-newsletter-right">
          <input
            className="email-input-box"
            placeholder="Enter your email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-label="Email address for newsletter subscription"
          />
          <Button
            text={"Subscribe"}
            filled={true}
            onClick={() => subscribe()}
          />
        </div>
      </div>
      <CustomHr />
      <div className="footer-about">
        <div className="footer-about-left">
          <div className="footer-logo">
            <Logo isLeft={true} />
          </div>
          <div className="footer-socials">
            {socials.map((social, index) => {
              return (
                <a
                  key={`footer-social-${index}`}
                  href={social.to}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  aria-label={social.label}
                  className="hover:cursor-pointer hover:opacity-80 transition-opacity"
                >
                  {social.icon}
                </a>
              );
            })}
          </div>
        </div>
        <div className="footer-about-right">
          {navigationItems.map((navigationItem, navigationIndex) => {
            return (
              <div key={navigationItem.title} className="footer-navigation-item">
                <div className="footer-navigation-item-title">
                  {navigationItem.title}
                </div>
                <div className="footer-navigation-item-items">
                  {navigationItem.items.map((item, index) => {
                    return (
                      <div key={`${navigationItem.title}-${item.name}`} className="footer-navigation-item-item">
                        {item.to.startsWith("http") ? (
                          <a href={item.to} target="_blank" rel="nofollow noopener noreferrer">
                            {item.name}
                          </a>
                        ) : (
                          <Link href={item.to}>{item.name}</Link>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <CustomHr />
      <div className="footer-legacy">
        <div className="footer-legacy-left">
          <Link
            href="/privacy-policy"
          >
            Privacy Policy
          </Link>
          <FontAwesomeIcon size={"2xs"} icon={faCircle} />
          <Link
            href="/terms-of-service"
          >
            Terms of Service
          </Link>
        </div>
        <div className="footer-legacy-right">
          <div>
            © 2026, Vettedcode Technologies India Pvt. Ltd.. All rights reserved
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
