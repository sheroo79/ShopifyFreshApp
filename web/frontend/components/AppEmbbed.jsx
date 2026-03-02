import { useEffect, useState } from "react";
import { Card, Button, Text, InlineStack } from "@shopify/polaris";

const getInitialIsSmallScreen = () =>
  typeof window !== "undefined" ? window.innerWidth < 640 : false;

const blocks = [
  "Reviews widget block",
  "Reviews widget block",
  "Reviews widget block",
  "Reviews widget block",
  "Reviews widget block",
  "Reviews widget block",
];

export default function AppEmbbed() {
  const [enabled, setEnabled] = useState(false);
  const [blockStates, setBlockStates] = useState(Array(blocks.length).fill(false));
  const [isSmallScreen, setIsSmallScreen] = useState(getInitialIsSmallScreen);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const handleResize = () => setIsSmallScreen(window.innerWidth < 640);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleEnableAll = () => {
    setEnabled(true);
    setBlockStates(Array(blocks.length).fill(true));
  };

  const handleDisableAll = () => {
    setEnabled(false);
    setBlockStates(Array(blocks.length).fill(false));
  };

  const handleBlockToggle = (index) => {
    if (!enabled) return;
    setBlockStates((prev) => {
      const updated = [...prev];
      updated[index] = !updated[index];
      return updated;
    });
  };

  const containerStyle = {
    padding: "8px",
    boxSizing: "border-box",
  };

  const headerStyle = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "24px",
    flexWrap: "wrap",
    rowGap: "10px",
  };

  const gridStyle = {
    display: "grid",
    gridTemplateColumns: isSmallScreen ? "1fr" : "1fr 1fr",
    gap: "16px",
    width: "100%",
  };

  const getBlockStyle = (active) => ({
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    border: `1px solid ${active ? "#22c55e" : "#d1d5db"}`,
    backgroundColor: active ? "#f0fdf4" : "#ffffff",
    borderRadius: "8px",
    padding: "12px 16px",
    transition: "all 0.2s ease-in-out",
    boxSizing: "border-box",
    width: "100%",
  });

  return (
    <Card roundedAbove="sm">
      <div style={containerStyle}>
        <div style={headerStyle}>
          <div>
            <Text variant="headingMd" as="h2">
              App Embed
            </Text>
            <Text variant="bodySm" tone="subdued">
              Use the APP normally after enabling
            </Text>
          </div>

          {!enabled ? (
            <Button tone="base" variant="primary" onClick={handleEnableAll}>
              Enable Now
            </Button>
          ) : (
            <Button tone="critical" variant="secondary" onClick={handleDisableAll}>
              Disable All
            </Button>
          )}
        </div>

        <div style={gridStyle}>
          {blocks.map((title, index) => (
            <div key={title + index} style={getBlockStyle(blockStates[index])}>
              <InlineStack gap="300" align="center">
                <Text variant="bodyMd" as="p" fontWeight="medium">
                  {title}
                </Text>
              </InlineStack>

              <Button
                onClick={() => handleBlockToggle(index)}
                disabled={!enabled}
                variant={blockStates[index] ? "primary" : "secondary"}
                tone={blockStates[index] ? "success" : "base"}
              >
                {blockStates[index] ? "Active" : "Disabled"}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}

