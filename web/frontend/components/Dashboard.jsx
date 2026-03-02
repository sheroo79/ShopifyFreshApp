import React, { useState } from "react";
import {
  Card,
  ProgressBar,
  Badge,
  Button,
  Icon,
  Text,
  BlockStack,
  InlineStack,
  Box,
  Divider,
} from "@shopify/polaris";
import {
  SettingsFilledIcon,
  ProductFilledIcon,
  QuestionCircleIcon,
  BulletIcon,
} from "@shopify/polaris-icons";
import AppEmbbed from "./AppEmbbed";
import EligibleCriteria from "./EligibleCriteria";

const Dashboard = () => {
  const [setupProgress] = useState(0.25);
  const [systemStatus] = useState(0.2);

  const setupSteps = [
    {
      id: 1,
      title: "Activate app",
      description: "Activate the APP to ensure that the APP runs normally in the store.",
      completed: false,
      showButton: true,
    },
    {
      id: 2,
      title: "Custom reviews widget",
      description: "",
      completed: true,
      showButton: false,
    },
    {
      id: 3,
      title: "Migrate or Import reviews",
      description: "",
      completed: false,
      showButton: false,
    },
    {
      id: 4,
      title: "Congratulations! Your limited-time discount is ready",
      description: "",
      completed: false,
      showButton: false,
    },
  ];

  const analyticsCards = Array(6).fill({
    title: "Processing Status",
    subtitle: "Lorem ipsum dolor sit amet",
    value: "3032.44",
  });

  const quotaItems = [
    { label: "Products", current: 24, total: 90 },
    { label: "Reviews", current: 40, total: 90 },
    { label: "Collections", current: 18, total: 90 },
    { label: "Widgets", current: 78, total: 90 },
  ];

  const quickTips = [
    "Summaries automatically update when new reviews are added",
    "Visit the settings page to configure your Judge.me integration",
    "Use the 'Generate All' button after making style changes",
    "Filter reviews easily to view only verified, recent, or high-rated feedback.",
    "Leverage AI-generated summaries to quickly understand customer sentiment and key themes in reviews.",
    "Regularly check the analytics section to monitor review trends and customer feedback over time.",
  ];

  const stepCardStyle = (completed) => ({
    padding: "16px",
    borderRadius: "8px",
    border: "1px solid #E5E7EB",
    backgroundColor: completed ? "#FFFFFF" : "#F9FAFB",
  });

  const stepIconWrapper = (completed) => ({
    marginTop: "4px",
    width: "20px",
    height: "20px",
    borderRadius: "9999px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: completed ? "#111827" : "transparent",
    border: completed ? "none" : "2px solid #9CA3AF",
  });

  return (
    <div style={{ backgroundColor: "#F3F4F6", minHeight: "100vh", padding: "24px" }}>
      <div style={{ maxWidth: "100%", margin: "0 auto" }}>
        <div style={{ marginBottom: "24px" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              marginBottom: "24px",
              flexWrap: "wrap",
              gap: "16px",
            }}
          >
            <div>
              <h1 style={{ fontSize: "20px", fontWeight: 600, color: "#111827", marginBottom: "4px" }}>
                Dashboard
              </h1>
              <p style={{ fontSize: "13px", color: "#4B5563" }}>
                Transform customer reviews into powerful product insights
              </p>
            </div>

            <InlineStack gap="200">
              <Button variant="primary" tone="success" size="large">
                Refresh Data
              </Button>
              <Button variant="primary" icon={SettingsFilledIcon} />
            </InlineStack>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr",
            gap: "24px",
            alignItems: "start",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <Card>
              <div style={{ padding: "8px" }}>
                <BlockStack gap="400">
                  <Text variant="headingMd" as="h2">
                    Setup guide
                  </Text>

                  <Box>
                    <div style={{ marginBottom: "8px" }}>
                      <Text variant="bodyMd" as="p" tone="subdued">
                        1/4 completed
                      </Text>
                    </div>
                    <ProgressBar progress={setupProgress * 100} size="small" tone="primary" />
                  </Box>

                  <BlockStack gap="300">
                    {setupSteps.map((step) => (
                      <div key={step.id} style={stepCardStyle(step.completed)}>
                        <InlineStack gap="300" align="start">
                          <div style={stepIconWrapper(step.completed)}>
                            {step.completed ? (
                              <svg
                                width="14"
                                height="14"
                                viewBox="0 0 14 14"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                aria-hidden
                              >
                                <path
                                  d="M11.6666 3.5L5.24992 9.91667L2.33325 7"
                                  stroke="white"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            ) : null}
                          </div>

                          <BlockStack gap="200">
                            <Text variant="bodyMd" as="h3" fontWeight="semibold">
                              {step.title}
                            </Text>
                            {step.description && (
                              <Text variant="bodySm" as="p" tone="subdued">
                                {step.description}
                              </Text>
                            )}
                            {step.showButton && (
                              <div style={{ marginTop: "8px" }}>
                                <Button size="slim" variant="primary">
                                  Refresh Data
                                </Button>
                              </div>
                            )}
                          </BlockStack>
                        </InlineStack>
                      </div>
                    ))}
                  </BlockStack>
                </BlockStack>
              </div>
            </Card>

            <Card>
              <div style={{ padding: "8px" }}>
                <BlockStack gap="400">
                  <InlineStack align="space-between">
                    <InlineStack gap="200" align="center">
                      <Text variant="headingMd" as="h2">
                        Analytics
                      </Text>
                      <Icon source={QuestionCircleIcon} tone="subdued" />
                    </InlineStack>

                    <InlineStack gap="300">
                      <Button plain>View Reports</Button>
                      <Button plain disclosure="down">
                        Last 30 Days
                      </Button>
                    </InlineStack>
                  </InlineStack>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(2, 1fr)",
                      gap: "16px",
                    }}
                  >
                    {analyticsCards.map((card, index) => (
                      <div
                        key={index}
                        style={{
                          border: "1px solid #E5E7EB",
                          borderRadius: "8px",
                          padding: "16px",
                          backgroundColor: "#FFFFFF",
                        }}
                      >
                        <BlockStack gap="300">
                          <InlineStack gap="300" align="start">
                            <div
                              style={{
                                width: "40px",
                                height: "40px",
                                backgroundColor: "#D1D5DB",
                                borderRadius: "8px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                              }}
                            >
                              <Icon source={ProductFilledIcon} tone="primary" />
                            </div>

                            <BlockStack gap="100">
                              <Text variant="bodyMd" as="h3" fontWeight="medium">
                                {card.title}
                              </Text>
                              <Text variant="bodySm" as="p" tone="subdued">
                                {card.subtitle}
                              </Text>
                            </BlockStack>
                          </InlineStack>

                          <Text variant="heading2xl" as="p" fontWeight="semibold">
                            {card.value}
                          </Text>
                        </BlockStack>
                      </div>
                    ))}
                  </div>
                </BlockStack>
              </div>
            </Card>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <Card>
              <div style={{ padding: "8px" }}>
                <BlockStack gap="400">
                  <InlineStack align="space-between" blockAlign="center">
                    <Text variant="headingMd" as="h2">
                      System Status
                    </Text>
                    <Badge tone="base" icon={BulletIcon}>
                      Ready
                    </Badge>
                  </InlineStack>

                  <Box>
                    <div style={{ marginBottom: "8px" }}>
                      <Text variant="bodySm" as="p" tone="subdued">
                        {Math.round(systemStatus * 100)}%
                      </Text>
                    </div>
                    <ProgressBar progress={systemStatus * 100} size="small" tone="success" />
                  </Box>

                  <BlockStack gap="300">
                    <Divider />
                    <InlineStack align="space-between">
                      <Text variant="bodyMd" as="p" fontWeight="medium">
                        Last Updated
                      </Text>
                      <div style={{ textAlign: "right" }}>
                        <Text variant="bodySm" as="p" tone="subdued">
                          18/08/2025
                        </Text>
                        <Text variant="bodySm" as="p" tone="subdued">
                          23:30:10 PM
                        </Text>
                      </div>
                    </InlineStack>

                    <Divider />
                    <InlineStack align="space-between">
                      <Text variant="bodyMd" as="p" fontWeight="medium">
                        Processing Queue
                      </Text>
                      <div style={{ textAlign: "right" }}>
                        <Text variant="bodySm" as="p" tone="subdued">
                          No active
                        </Text>
                        <Text variant="bodySm" as="p" tone="subdued">
                          processing
                        </Text>
                      </div>
                    </InlineStack>
                  </BlockStack>
                </BlockStack>
              </div>
            </Card>

            <Card>
              <div style={{ padding: "8px" }}>
                <BlockStack gap="400">
                  <Text variant="headingMd" as="h2">
                    Quota
                  </Text>

                  <BlockStack gap="400">
                    {quotaItems.map((item, index) => (
                      <Box key={index}>
                        <InlineStack align="space-between" blockAlign="center">
                          <Text variant="bodySm" as="p">
                            {item.label}
                          </Text>
                          <Text variant="bodySm" as="p" fontWeight="medium">
                            {item.current}/{item.total}
                          </Text>
                        </InlineStack>

                        <div style={{ marginTop: "8px" }}>
                          <ProgressBar
                            progress={(item.current / item.total) * 100}
                            size="small"
                            tone="success"
                          />
                        </div>
                      </Box>
                    ))}
                  </BlockStack>
                </BlockStack>
              </div>
            </Card>

            <Card>
              <div style={{ padding: "8px" }}>
                <BlockStack gap="400">
                  <Text variant="headingMd" as="h2">
                    Quick Tips
                  </Text>

                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "8px",
                      marginTop: "8px",
                    }}
                  >
                    {quickTips.map((tip, index) => (
                      <div key={index} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            width: "16px",
                            height: "16px",
                          }}
                        >
                          <Icon source={BulletIcon} tone="primary" />
                        </div>

                        <Text variant="bodySm" as="p" tone="subdued">
                          {tip}
                        </Text>
                      </div>
                    ))}
                  </div>
                </BlockStack>
              </div>
            </Card>
          </div>
        </div>

        <div style={{ marginTop: "28px" }}>
          <AppEmbbed />
        </div>
        <div style={{ marginTop: "28px" }}>
          <EligibleCriteria />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

