import styles from "./wedding-editorial.module.css";

/** Small decorative layers; photography and readable content stay in front. */
export function WeddingDepth({ scene }: { scene: "intro" | "enquiry" }) {
  const gold = `wedding-gold-${scene}`;
  return <div className={`${styles.depthScene} ${scene === "enquiry" ? styles.depthEnquiry : ""}`} aria-hidden="true">
    <svg className={`${styles.depthAccent} ${styles.depthFlower}`} viewBox="0 0 180 180" focusable="false"><defs><radialGradient id={gold} cx="35%" cy="30%"><stop offset="0" stopColor="#fff0bd" /><stop offset=".6" stopColor="#efc566" /><stop offset="1" stopColor="#ba7a2d" /></radialGradient></defs><g fill={`url(#${gold})`}>{Array.from({ length: 8 }, (_, index) => <ellipse key={index} cx="90" cy="49" rx="19" ry="35" transform={`rotate(${index * 45} 90 90)`} />)}<circle cx="90" cy="90" r="23" fill="#a75632" /><circle cx="85" cy="84" r="14" fill="#dfaa50" /></g></svg>
    <svg className={`${styles.depthAccent} ${styles.depthRings}`} viewBox="0 0 200 160" fill="none" focusable="false"><ellipse cx="76" cy="91" rx="46" ry="46" stroke="#d6ad5b" strokeWidth="9" /><ellipse cx="126" cy="91" rx="46" ry="46" stroke="#f2dba0" strokeWidth="9" /><path d="m120 39 13-23 19 5 7 26-21 14Z" fill="#f5e6be" stroke="#c79b46" strokeWidth="2" /><path d="m133 16 5 45m-18-22 39 8" stroke="#c79b46" strokeWidth="1.5" /></svg>
    <svg className={`${styles.depthAccent} ${styles.depthLeaf}`} viewBox="0 0 130 180" fill="none" focusable="false"><path d="M39 164c12-39 16-84 46-128" stroke="#7b9577" strokeWidth="3" /><path d="M51 119C5 112 12 69 16 59c30 8 51 22 35 60Zm15-42c-8-43 23-62 41-62 0 30-7 53-41 62Zm-20 63c-3-30 30-48 58-40-10 26-30 44-58 40Z" fill="#93a587" /><path d="m23 70 28 49m20-49 27-44m-46 108 40-28" stroke="#ccd3a9" strokeWidth="2" /></svg>
  </div>;
}
