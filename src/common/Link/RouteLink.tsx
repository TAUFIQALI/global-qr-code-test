
import { Link, LinkProps } from "react-router-dom";

interface Props extends LinkProps {
  hover?: boolean;
}

const RouteLink: React.FC<Props> = ({ to = "", children, hover = false, ...rest }) => {
  return (
    <Link
      to={to}
      style={{
        color: "inherit",
        textDecoration: hover ? "underline" : "none",
        display: "flex",
      }}
      {...rest}
    >
      {children || null}
    </Link>
  );
};

export default RouteLink;
