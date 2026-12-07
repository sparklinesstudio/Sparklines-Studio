import styles from "./wedding-editorial.module.css";

export function WeddingWords({ text }: { text: string }) {
  return text.split(" ").map((word, index, words) => <span key={`${word}-${index}`}><span className={styles.wordMask}><span data-wedding-word>{word}</span></span>{index < words.length - 1 ? " " : ""}</span>);
}
