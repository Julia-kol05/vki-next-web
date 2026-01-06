import Link from "next/link";

const BackNavigationButton = ({
  href,
  text,
}: {
  href: string;
  text: string;
}) => {
  return (
    <Link href={href}>
      <a style={{ marginTop: "20px", display: "block" }}>{text}</a>
    </Link>
  );
};

export default BackNavigationButton;
