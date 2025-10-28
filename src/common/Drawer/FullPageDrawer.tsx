
import { Box, Drawer, DrawerProps } from "@mui/material";

interface Props extends DrawerProps {
  height?: string | number;
  zIndex?: string | number;
  disableBackdropClick?: boolean;
  extraPropsActive?: boolean;
  onClose?: () => void;
}

const FullPageDrawer: React.FC<Props> = ({
  anchor = "top",
  open,
  onClose,
  height = "96vh",
  zIndex = "1200",
  children,
  disableBackdropClick = false,
  extraPropsActive = false,
}) => {
  const toggleDrawer = () => (event: any, reason: any) => {
    console.log("hit:: ", event, reason);
    if (event.type === "keydown" && (event.key === "Tab" || event.key === "Shift")) {
      return;
    }
    if (disableBackdropClick && reason === "backdropClick") {
      return;
    }
    if (onClose) {
      onClose();
    }
  };
  let extra_props: {
    [key: string]: boolean;
  } = {};
  if (extraPropsActive !== undefined && extraPropsActive) {
    extra_props["disableEnforceFocus"] = true;
    extra_props["disableAutoFocus"] = true;
  }
  return (
    <Drawer
      anchor={anchor}
      open={open}
      onClose={toggleDrawer}
      sx={{
        zIndex: `${zIndex} !important`,
        "& .MuiPaper-root": {
          width: "98%",
          height: height,
          margin: "8px auto",
          borderRadius: "4px",
        },
      }}
      {...extra_props}
    >
      <Box>{children}</Box>
    </Drawer>
  );
};

export default FullPageDrawer;
