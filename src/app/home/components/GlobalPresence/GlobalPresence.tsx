"use client";

import React, { useState, useRef, useMemo } from "react";
import Image from "next/image";
import styles from "./GlobalPresence.module.scss";
import {
  Globe,
  type GlobeLocation,
  type GlobeConnection,
  type GlobeRef,
} from "./3d_geographic_earth_globe";

interface ZenmonkLocation extends GlobeLocation {
  flag: string;
  address: string;
  city: string;
}

const ZENMONK_LOCATIONS: Record<string, ZenmonkLocation> = {
  India: {
    id: "India",
    name: "India (Mohali HQ)",
    city: "Mohali / Chandigarh",
    latitude: 30.7046,
    longitude: 76.7179,
    type: "city",
    color: "#f7941d",
    flag: "/assets/flag_india.png",
    address:
      "Asha Tower, Phase 8B, Industrial Area, Sector 75, Sahibzada Ajit Singh Nagar (Mohali), Punjab 160055",
    description: "Zenmonk Innovation Center & Global Headquarters",
  },
  Spain: {
    id: "Spain",
    name: "Spain (Madrid)",
    city: "Madrid",
    latitude: 40.4168,
    longitude: -3.7038,
    type: "city",
    color: "#f7941d",
    flag: "/assets/flag_spain.png",
    address: "Calle Gran Vía 28, Planta 5, 28013 Madrid, Spain",
    description: "European Strategic Hub & Development Office",
  },
  Brazil: {
    id: "Brazil",
    name: "Brazil (São Paulo)",
    city: "São Paulo",
    latitude: -23.5505,
    longitude: -46.6333,
    type: "city",
    color: "#f7941d",
    flag: "/assets/flag_brazil.png",
    address: "Av. Paulista 1374, Bela Vista, São Paulo - SP, 01310-100, Brazil",
    description: "Latin American Regional Headquarters",
  },
  Ecuador: {
    id: "Ecuador",
    name: "Ecuador (Quito)",
    city: "Quito",
    latitude: -0.1807,
    longitude: -78.4678,
    type: "city",
    color: "#f7941d",
    flag: "/assets/flag_ecuador.png",
    address: "Av. Amazonas N24-196 y Luis Cordero, Quito, Ecuador",
    description: "Andean Digital Solutions & Engineering Center",
  },
  Peru: {
    id: "Peru",
    name: "Peru (Lima)",
    city: "Lima",
    latitude: -12.0464,
    longitude: -77.0428,
    type: "city",
    color: "#f7941d",
    flag: "/assets/flag_peru.png",
    address: "Av. Javier Prado Este 4200, Santiago de Surco, Lima, Peru",
    description: "South America Client Relations & Innovation Lab",
  },
  Colombia: {
    id: "Colombia",
    name: "Colombia (Bogotá)",
    city: "Bogotá",
    latitude: 4.711,
    longitude: -74.0721,
    type: "city",
    color: "#f7941d",
    flag: "/assets/flag_colombia.png",
    address: "Carrera 7 #71-21, Torre B, Piso 12, Bogotá, Colombia",
    description: "Colombia Engineering & Technology Center",
  },
};

const ZENMONK_CONNECTIONS: GlobeConnection[] = [
  { from: "India", to: "Spain", color: "#f7941d", speed: 0.8 },
  { from: "Spain", to: "Brazil", color: "#f7941d", speed: 0.85 },
  { from: "Brazil", to: "Colombia", color: "#38bdf8", speed: 0.75 },
  { from: "Colombia", to: "Ecuador", color: "#38bdf8", speed: 0.9 },
  { from: "Ecuador", to: "Peru", color: "#38bdf8", speed: 0.8 },
];

const countries = ["India", "Spain", "Brazil", "Ecuador", "Peru", "Colombia"];

export default function GlobalPresence() {
  const [selectedCountry, setSelectedCountry] = useState("India");
  const globeRef = useRef<GlobeRef>(null);

  const locationsList = useMemo(() => Object.values(ZENMONK_LOCATIONS), []);

  const selectedLocation =
    ZENMONK_LOCATIONS[selectedCountry] || locationsList[0];

  const handleCountrySelect = (country: string) => {
    setSelectedCountry(country);
    const loc = ZENMONK_LOCATIONS[country];
    if (loc && globeRef.current) {
      globeRef.current.focusLocation(loc, 1100);
    }
  };

  const handleLocationSelectOnGlobe = (loc: GlobeLocation) => {
    if (ZENMONK_LOCATIONS[loc.id]) {
      setSelectedCountry(loc.id);
    }
  };

  const handleCountrySelectOnGlobe = (country: { name: string }) => {
    const matched = Object.keys(ZENMONK_LOCATIONS).find(
      (c) => c.toLowerCase() === country.name.toLowerCase(),
    );
    if (matched) {
      handleCountrySelect(matched);
    }
  };

  return (
    <section
      id="contact"
      className={styles.globalSection}
      aria-label="Global Presence"
    >
      <div className={styles.container}>
        <div className={styles.leftCol}>
          <span className={styles.badge}>TRUSTED GLOBALLY</span>
          <h2 className={styles.heading}>
            Lets <span className={styles.fireUpText}>fire up</span> your
            business!
          </h2>
          <p className={styles.subtext}>
            Team up with us today for an unforgettable experience
          </p>

          <div className={styles.featuresList}>
            <div className={styles.featureItem}>
              <div className={styles.featureIconCircle}>
                <svg
                  width="26"
                  height="26"
                  viewBox="247 706 55 55"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect
                    x="248.5"
                    y="707.5"
                    width="52"
                    height="52"
                    rx="26"
                    stroke="#F5922E"
                    strokeWidth="2.5"
                  />
                  <path
                    d="M279.309 738.045C280.373 737.441 280.235 735.114 279.002 732.844C278.474 731.866 277.823 731.074 277.173 730.521C276.396 731.11 275.454 731.43 274.485 731.433C273.516 731.431 272.572 731.111 271.793 730.521C271.143 731.074 270.495 731.867 269.964 732.844C268.73 735.113 268.594 737.441 269.661 738.045C270.136 738.322 270.637 738.114 271.154 737.606C271.057 738.154 271.008 738.709 271.009 739.266C271.009 741.867 271.997 743.97 273.214 743.97C273.947 743.97 274.31 743.204 274.485 742.032C274.658 743.196 275.022 743.97 275.75 743.97C276.962 743.97 277.958 741.866 277.958 739.266C277.958 738.681 277.904 738.123 277.812 737.607C278.332 738.116 278.832 738.327 279.308 738.047L279.309 738.045ZM274.484 730.548C274.976 730.555 275.464 730.463 275.921 730.275C276.377 730.088 276.793 729.81 277.143 729.458C277.494 729.105 277.772 728.685 277.962 728.221C278.151 727.757 278.249 727.26 278.249 726.757C278.249 726.255 278.151 725.758 277.961 725.294C277.77 724.831 277.492 724.411 277.141 724.058C276.791 723.706 276.375 723.428 275.918 723.241C275.461 723.054 274.973 722.962 274.481 722.97C273.507 722.986 272.578 723.392 271.895 724.101C271.212 724.81 270.829 725.765 270.829 726.76C270.83 727.755 271.213 728.71 271.897 729.419C272.581 730.127 273.51 730.533 274.484 730.548ZM281.935 732.951C282.727 732.927 283.479 732.589 284.031 732.008C284.583 731.428 284.892 730.65 284.892 729.84C284.892 729.031 284.583 728.253 284.031 727.673C283.479 727.092 282.727 726.754 281.935 726.73C281.127 726.73 280.352 727.058 279.781 727.642C279.21 728.225 278.889 729.017 278.889 729.842C278.889 730.667 279.21 731.458 279.781 732.042C280.353 732.625 281.127 732.953 281.935 732.953L281.935 732.951ZM285.645 734.837C285.21 734.033 284.678 733.383 284.144 732.929C283.505 733.412 282.731 733.674 281.936 733.677C281.281 733.677 280.67 733.494 280.136 733.19C280.566 734.158 280.833 735.138 280.882 736.015C280.963 737.357 280.553 738.353 279.731 738.818C279.555 738.917 279.363 738.984 279.165 739.016C279.115 739.363 279.081 739.724 279.081 740.105C279.081 742.242 279.892 743.968 280.892 743.968C281.493 743.968 281.793 743.339 281.935 742.377C282.077 743.334 282.376 743.968 282.976 743.968C283.968 743.968 284.788 742.241 284.788 740.107C284.788 739.626 284.742 739.168 284.666 738.743C285.093 739.162 285.504 739.335 285.896 739.104C286.769 738.609 286.656 736.698 285.644 734.836L285.645 734.837ZM267.033 732.951C267.635 732.951 268.224 732.768 268.724 732.426C269.225 732.084 269.615 731.598 269.845 731.03C270.075 730.462 270.135 729.836 270.017 729.233C269.9 728.63 269.609 728.076 269.184 727.641C268.758 727.206 268.215 726.91 267.625 726.791C267.034 726.671 266.422 726.732 265.866 726.968C265.309 727.203 264.834 727.602 264.499 728.113C264.165 728.625 263.986 729.226 263.986 729.841C263.987 730.666 264.308 731.457 264.879 732.041C265.45 732.625 266.225 732.952 267.033 732.953V732.951ZM269.231 738.815C267.85 738.031 267.724 735.694 268.835 733.188C268.286 733.507 267.666 733.676 267.034 733.678C266.205 733.678 265.445 733.395 264.823 732.929C264.29 733.382 263.758 734.032 263.321 734.835C262.31 736.698 262.199 738.609 263.073 739.104C263.463 739.332 263.874 739.161 264.298 738.744C264.221 739.194 264.182 739.649 264.181 740.106C264.181 742.242 264.992 743.967 265.992 743.967C266.593 743.967 266.893 743.338 267.035 742.377C267.179 743.334 267.478 743.968 268.076 743.968C269.07 743.968 269.888 742.241 269.888 740.107C269.888 739.723 269.853 739.361 269.804 739.014C269.603 738.982 269.409 738.914 269.232 738.814L269.231 738.815Z"
                    fill="#F5922E"
                  />
                </svg>
              </div>
              <div className={styles.featureContent}>
                <h4 className={styles.featureTitle}>Global Reach</h4>
                <p className={styles.featureDesc}>
                  Serving clients in 7+ countries .
                </p>
              </div>
            </div>

            <div className={styles.featureItem}>
              <div className={styles.featureIconCircle}>
                <svg
                  width="26"
                  height="26"
                  viewBox="247 795 54 54"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect
                    x="248.5"
                    y="796.5"
                    width="51"
                    height="51"
                    rx="25.5"
                    stroke="#F5922E"
                    strokeWidth="2.5"
                  />
                  <path
                    d="M283.709 810.97C282.652 812.012 281.394 812.814 280.018 813.325C278.567 813.589 274.55 811.669 272.571 813.629C272.241 813.969 271.833 814.309 271.407 814.649C270.475 814.229 269.039 813.589 267.991 812.969C266.944 812.349 264.305 810.97 264.305 810.97L258.483 817.968C258.483 817.968 259.919 819.968 260.812 821.288C261.394 822.168 262.112 823.507 262.578 824.407L261.918 825.207C261.761 825.531 261.705 825.896 261.757 826.254C261.809 826.612 261.967 826.945 262.209 827.207C262.489 827.424 262.831 827.542 263.182 827.541C263.533 827.54 263.874 827.422 264.153 827.203C264.05 827.328 263.971 827.473 263.922 827.63C263.874 827.787 263.856 827.952 263.87 828.116C263.884 828.28 263.929 828.439 264.003 828.585C264.078 828.731 264.179 828.86 264.303 828.964C264.599 829.141 264.936 829.234 265.279 829.234C265.622 829.233 265.959 829.139 266.255 828.96C266.033 829.245 265.912 829.599 265.911 829.964C265.91 830.329 266.029 830.684 266.249 830.97C266.535 831.072 266.84 831.105 267.14 831.065C267.441 831.026 267.728 830.915 267.98 830.742C267.854 831.048 267.821 831.386 267.886 831.712C267.951 832.038 268.11 832.335 268.343 832.566C268.671 832.715 269.031 832.776 269.388 832.744C269.746 832.712 270.089 832.587 270.388 832.382L271.389 831.448C272.305 832.388 273.568 832.97 274.963 832.97L275.082 832.968C275.542 832.927 275.982 832.759 276.356 832.48C276.73 832.202 277.023 831.823 277.204 831.386C277.488 831.498 277.81 831.574 278.151 831.574C278.609 831.574 279.034 831.438 279.393 831.204C280.528 830.43 280.257 829.83 280.257 829.83C280.66 830.009 281.109 830.052 281.537 829.951C281.966 829.851 282.352 829.613 282.642 829.272C282.942 828.956 283.131 828.545 283.18 828.105C283.228 827.665 283.133 827.221 282.909 826.843C282.922 826.85 282.936 826.853 282.95 826.853C283.767 826.853 284.477 826.389 284.848 825.705C285.031 825.219 285.093 824.694 285.028 824.177C284.963 823.66 284.774 823.168 284.477 822.745L284.483 822.755C286.074 822.436 286.016 821.616 286.792 820.416C287.526 819.436 288.441 818.615 289.483 818L283.709 810.97ZM283.612 825.087C282.758 825.967 282.098 825.587 280.643 824.447C279.188 823.307 276.296 821.168 276.296 821.168C276.415 821.778 276.688 822.308 277.074 822.729C277.693 823.447 279.537 825.087 280.41 825.927C280.953 826.447 282.35 827.487 281.535 828.286C280.721 829.086 280.08 828.286 278.741 827.167C277.402 826.047 274.414 823.287 274.414 823.287C274.398 823.552 274.436 823.817 274.527 824.065C274.617 824.313 274.757 824.539 274.938 824.727C275.268 825.127 277.111 826.967 277.888 827.807C278.664 828.646 279.343 829.146 278.683 829.806C278.023 830.466 276.684 829.426 275.947 828.646C274.802 827.507 272.532 825.387 272.532 825.387L272.53 825.493C272.53 826.061 272.72 826.581 273.04 826.993C273.599 827.749 274.686 828.728 275.346 829.488C276.005 830.248 276.393 830.888 275.346 831.488C274.298 832.088 272.745 830.608 272.066 829.888V829.884C272.068 829.686 271.999 829.495 271.872 829.346C271.64 829.125 271.353 828.974 271.044 828.908C270.734 828.841 270.413 828.863 270.114 828.97C270.237 828.857 270.335 828.718 270.403 828.563C270.47 828.409 270.506 828.241 270.507 828.071C270.508 827.901 270.475 827.733 270.409 827.577C270.343 827.422 270.247 827.282 270.126 827.167C269.871 826.968 269.56 826.86 269.241 826.861C268.921 826.861 268.61 826.969 268.356 827.169C268.485 827.042 268.584 826.887 268.647 826.716C268.709 826.544 268.733 826.36 268.718 826.178C268.702 825.995 268.646 825.819 268.555 825.662C268.464 825.504 268.34 825.37 268.191 825.269C267.844 825.044 267.436 824.938 267.027 824.967C266.618 824.996 266.228 825.158 265.913 825.429C266.123 825.166 266.227 824.83 266.203 824.491C266.178 824.151 266.027 823.835 265.781 823.607C265.475 823.316 265.086 823.133 264.672 823.087C264.257 823.041 263.839 823.134 263.48 823.351L262.19 821.106C261.297 819.646 260.249 818.126 260.249 818.126L264.673 812.587C264.673 812.587 266.245 813.587 267.545 814.347C268.185 814.727 269.291 815.227 270.126 815.627C268.806 816.647 267.7 817.626 268.03 818.306C268.618 818.742 269.32 818.983 270.044 818.996C270.768 819.008 271.478 818.793 272.08 818.378C272.851 817.848 273.759 817.568 274.686 817.572C275.359 817.572 275.999 817.716 276.58 817.978C277.655 818.726 279.634 820.566 281.438 821.726C283.709 823.425 284.155 824.525 283.612 825.085V825.087Z"
                    fill="#F5922E"
                  />
                </svg>
              </div>
              <div className={styles.featureContent}>
                <h4 className={styles.featureTitle}>Local Understanding</h4>
                <p className={styles.featureDesc}>
                  We combine global expertise with local market knowledge to
                  deliver the best results
                </p>
              </div>
            </div>
          </div>

          <div className={styles.flagsRow} role="tablist">
            {countries.map((country) => (
              <button
                key={country}
                role="tab"
                aria-selected={selectedCountry === country}
                className={`${styles.flagBtn} ${
                  selectedCountry === country ? styles.active : ""
                }`}
                onClick={() => handleCountrySelect(country)}
                title={country}
              >
                <Image
                  src={ZENMONK_LOCATIONS[country].flag}
                  alt={`${country} Flag`}
                  width={58}
                  height={40}
                />
              </button>
            ))}
          </div>

          <div className={styles.locationCard}>
            <h3 className={styles.countryName}>
              {selectedCountry.toUpperCase()}
            </h3>
            <div className={styles.locationAddressRow}>
              <div className={styles.addressIconCircle}>
                <svg
                  width="24"
                  height="24"
                  viewBox="250 1053 54 54"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect
                    x="251.5"
                    y="1054.5"
                    width="51"
                    height="51"
                    rx="25.5"
                    stroke="#F5922E"
                    strokeWidth="2.5"
                  />
                  <path
                    d="M276.616 1079.43C275.953 1079.43 275.317 1079.17 274.848 1078.7C274.38 1078.23 274.116 1077.59 274.116 1076.93C274.116 1076.27 274.38 1075.63 274.848 1075.16C275.317 1074.69 275.953 1074.43 276.616 1074.43C277.279 1074.43 277.915 1074.69 278.384 1075.16C278.853 1075.63 279.116 1076.27 279.116 1076.93C279.116 1077.26 279.052 1077.58 278.926 1077.89C278.8 1078.19 278.616 1078.47 278.384 1078.7C278.152 1078.93 277.876 1079.12 277.573 1079.24C277.27 1079.37 276.945 1079.43 276.616 1079.43ZM276.616 1069.93C274.76 1069.93 272.979 1070.67 271.666 1071.98C270.354 1073.29 269.616 1075.08 269.616 1076.93C269.616 1082.18 276.616 1089.93 276.616 1089.93C276.616 1089.93 283.616 1082.18 283.616 1076.93C283.616 1075.08 282.879 1073.29 281.566 1071.98C280.253 1070.67 278.473 1069.93 276.616 1069.93Z"
                    fill="#F5922E"
                  />
                </svg>
              </div>
              <p className={styles.addressText}>{selectedLocation.address}</p>
            </div>
          </div>
        </div>

        <div className={styles.rightCol}>
          <div className={styles.globeWrapper}>
            <Globe
              ref={globeRef}
              locations={locationsList}
              connections={ZENMONK_CONNECTIONS}
              selectedLocation={selectedLocation}
              focusedLocation={selectedLocation}
              onLocationSelect={handleLocationSelectOnGlobe}
              onCountrySelect={handleCountrySelectOnGlobe}
              showFloatingHud={false}
              showLocationCard={false}
              showAtmosphere={false}
              showBorders={false}
              showTooltips={false}
              enableZoom={false}
              transparentBg={true}
              showClouds={true}
              cloudOpacity={0.35}
              sunIntensity={2.4}
              autoRotate={true}
              autoRotateSpeed={0.25}
              radius={110}
              style={{ width: "100%", height: "100%" }}
            />
          </div>
          <div className={styles.groundShadow} />
        </div>
      </div>
    </section>
  );
}
