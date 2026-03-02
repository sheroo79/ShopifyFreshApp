import {
  Badge,
  BlockStack,
  Button,
  Card,
  Icon,
  InlineError,
  InlineStack,
  Spinner,
  Text,
} from "@shopify/polaris";
import { BulletIcon, ChevronDownIcon } from "@shopify/polaris-icons";
import { useEffect, useState } from "react";

import Widget1 from "../assets/widget-1.png";
import Widget2 from "../assets/widget-2.png";
import Widget3 from "../assets/widget-3.png";
import Widget4 from "../assets/widget-4.png";
import Widget5 from "../assets/widget-5.png";
import Widget6 from "../assets/widget-6.png";

export default function WidgetsDashboard() {
  const [widgets, setWidgets] = useState([]);
  const [columns, setColumns] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchWidgets = async () => {
    setLoading(true);
    setError("");

    try {
      await new Promise((resolve) => setTimeout(resolve, 500));

      const data = [
        {
          id: 1,
          title: "AI Reviews Summary",
          description: "Generate summarized insights from customer reviews using AI.",
          installed: true,
          gradient: "linear-gradient(to bottom right, #86efac, #4ade80)",
          pattern: "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)",
          image: Widget2,
          showInstall: true,
          customized: false,
        },
        {
          id: 2,
          title: "Pros and Cons",
          description: "Automatically extract pros and cons from product reviews.",
          installed: true,
          gradient: "linear-gradient(to bottom right, #93c5fd, #60a5fa)",
          pattern: "radial-gradient(circle at 80% 30%, rgba(255,255,255,0.1) 0%, transparent 50%)",
          image: Widget1,
          showInstall: false,
          customized: false,
        },
        {
          id: 3,
          title: "Scrolling Bar",
          description: "Display live customer testimonials in an elegant scroll bar.",
          installed: false,
          gradient: "linear-gradient(to bottom right, #f9a8d4, #f472b6)",
          pattern: "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)",
          image: Widget3,
          showInstall: true,
          customized: false,
        },
        {
          id: 4,
          title: "AI Reviews Summary",
          description: "Generate summarized insights from customer reviews using AI.",
          installed: true,
          gradient: "linear-gradient(to bottom right, #86efac, #4ade80)",
          pattern: "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)",
          image: Widget4,
          showInstall: true,
          customized: false,
        },
        {
          id: 5,
          title: "Pros and Cons",
          description: "Automatically extract pros and cons from product reviews.",
          installed: true,
          gradient: "linear-gradient(to bottom right, #93c5fd, #60a5fa)",
          pattern: "radial-gradient(circle at 80% 30%, rgba(255,255,255,0.1) 0%, transparent 50%)",
          image: Widget6,
          showInstall: false,
          customized: false,
        },
        {
          id: 6,
          title: "Scrolling Bar",
          description: "Display live customer testimonials in an elegant scroll bar.",
          installed: true,
          gradient: "linear-gradient(to bottom right, #f9a8d4, #f472b6)",
          pattern: "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)",
          image: Widget5,
          showInstall: true,
          customized: false,
        },
      ];

      setWidgets(data);
    } catch (err) {
      setError("Failed to load widgets. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const handleInstall = (id) => {
    setWidgets((prev) =>
      prev.map((w) => (w.id === id ? { ...w, installed: true, showInstall: false } : w))
    );
  };

  const handleCustomize = (id) => {
    setWidgets((prev) =>
      prev.map((w) => (w.id === id ? { ...w, customized: !w.customized } : w))
    );
  };

  useEffect(() => {
    const updateColumns = () => {
      if (window.innerWidth >= 1024) setColumns(3);
      else if (window.innerWidth >= 768) setColumns(2);
      else setColumns(1);
    };
    updateColumns();
    window.addEventListener("resize", updateColumns);
    return () => window.removeEventListener("resize", updateColumns);
  }, []);

  useEffect(() => {
    fetchWidgets();
  }, []);

  const gridStyle = {
    display: "grid",
    gridTemplateColumns: `repeat(${columns}, 1fr)`,
    gap: "19px",
  };

  return (
    <div
      style={{
        backgroundColor: "#f6f6f7",
        padding: "2rem",
        minHeight: "100vh",
      }}
    >
      <BlockStack gap="500">
        <InlineStack align="space-between" blockAlign="center">
          <Text variant="heading2xl" as="h1" fontWeight="bold">
            Widgets
          </Text>
          <Button>
            <InlineStack gap="100" align="center">
              Change Theme
              <Icon source={ChevronDownIcon} />
            </InlineStack>
          </Button>
        </InlineStack>

        {error && <InlineError message={error} fieldID="widgets-error" />}

        {loading ? (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              minHeight: "60vh",
            }}
          >
            <Spinner accessibilityLabel="Loading widgets" size="large" />
          </div>
        ) : (
          <div style={gridStyle}>
            {widgets.map((widget) => (
              <Card
                key={widget.id}
                sectioned
                roundedAbove="sm"
                style={{
                  transition: "all 0.25s ease",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.08)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <BlockStack gap="400">
                  <div
                    style={{
                      position: "relative",
                      height: "220px",
                      background: widget.gradient,
                      overflow: "hidden",
                      borderRadius: "8px",
                    }}
                  >
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        background: widget.pattern,
                        opacity: 0.25,
                      }}
                    />
                    <img
                      src={widget.image}
                      alt={widget.title}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        transition: "transform 0.4s ease",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                    />
                  </div>

                  <BlockStack gap="300">
                    <InlineStack align="space-between">
                      <Text variant="headingMd" fontWeight="semibold">
                        {widget.title}
                      </Text>
                      {widget.installed && (
                        <Badge tone="success" icon={BulletIcon}>
                          <InlineStack gap="20" align="center">
                            <div
                              style={{
                                backgroundColor: "#16a34a",
                                borderRadius: "50%",
                              }}
                            />
                            Installed
                          </InlineStack>
                        </Badge>
                      )}
                    </InlineStack>

                    <Text variant="bodyMd" tone="subdued">
                      {widget.description}
                    </Text>

                    <InlineStack gap="200">
                      {widget.showInstall && (
                        <Button onClick={() => handleInstall(widget.id)}>Install</Button>
                      )}
                      <Button variant="primary" onClick={() => handleCustomize(widget.id)}>
                        {widget.customized ? "Undo Customize" : "Customize"}
                      </Button>
                    </InlineStack>
                  </BlockStack>
                </BlockStack>
              </Card>
            ))}
          </div>
        )}
      </BlockStack>
    </div>
  );
}

