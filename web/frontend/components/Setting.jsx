import React, { useEffect, useState } from "react";
import {
  Card,
  Text,
  Badge,
  Icon,
  Divider,
  Button,
  Spinner,
  ProgressBar,
} from "@shopify/polaris";
import { CheckIcon } from "@shopify/polaris-icons";

function Setting() {
  const [accountData, setAccountData] = useState(null);
  const [appSettings, setAppSettings] = useState(null);
  const [planData, setPlanData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const account = {
          title: "Account",
          details: [
            { label: "Language", value: "Product Groups" },
            { label: "Product Groups", value: "Language" },
            { label: "Product Groups", value: "Products Groups" },
          ],
        };

        const settings = {
          embedStatus: false,
          description:
            "Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi nostrum blanditiis deleniti quae illo et magni. Praesentium iure omnis nisi neque perferendis debitis unde vel, temporibus perspiciatis? Distinctio, rerum ipsa!",
        };

        const plan = {
          name: "Free",
          trialDays: 7,
          refreshDate: "19th of each month at 14:32 PM",
          usage: "0/50",
          reviewsPerProduct: 6,
          growthFeatures: [
            "Lorem ipsum dolor sit amet",
            "Consectetur adipiscing elit",
            "Sed do eiusmod tempor incididunt",
            "Ut enim ad minim veniam",
            "Quis nostrud exercitation ullamco",
            "Duis aute irure dolor in reprehenderit",
            "Excepteur sint occaecat cupidatat non proident",
          ],
          usageProgress: 0,
          featureProgress: 25,
        };

        setAccountData(account);
        setAppSettings(settings);
        setPlanData(plan);
      } catch (err) {
        setError("Failed to load data");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
        }}
      >
        <Spinner accessibilityLabel="Loading settings" size="large" />
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: "16px", textAlign: "center" }}>
        <Text tone="critical">{error}</Text>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: "#F9FAFB", minHeight: "100vh" }}>
      <h1
        style={{
          paddingLeft: "16px",
          paddingTop: "16px",
          fontWeight: "bold",
          fontSize: "24px",
        }}
      >
        Settings
      </h1>
      <div
        style={{
          display: "flex",
          backgroundColor: "#F9FAFB",
          padding: "16px",
          gap: "12px",
          flexWrap: "wrap",
        }}
      >
        <div style={{ width: "20rem", marginBottom: "40px" }}>
          <Card sectioned>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Text variant="headingMd" as="h2">
                  {accountData?.title}
                </Text>
                <div>
                  <Icon source={CheckIcon} tone="base" />
                </div>
              </div>

              {accountData?.details?.map((item, index) => (
                <React.Fragment key={item.label}>
                  <Text as="p" variant="bodyMd">
                    {item.label}
                  </Text>
                  <Text as="p" variant="bodyMd">
                    {item.value}
                  </Text>
                  {index < accountData.details.length - 1 && (
                    <div style={{ margin: "8px 0" }}>
                      <Divider />
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </Card>
        </div>

        <div style={{ flex: 1, minWidth: "280px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <Card sectioned>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "4px",
                }}
              >
                <Text variant="headingMd" as="h2">
                  Enable App Embeds{" "}
                  <Badge tone={appSettings?.embedStatus ? "success" : "base"}>
                    {appSettings?.embedStatus ? "on" : "off"}
                  </Badge>
                </Text>
                <Button variant="primary">Refresh</Button>
              </div>
              <Text as="p" variant="bodyMd" tone="subdued" style={{ marginTop: "12px" }}>
                {appSettings?.description}
              </Text>
            </Card>

            <Card sectioned>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Text variant="headingMd" as="h2">
                  Current plan: {planData?.name}
                </Text>
                <Button variant="primary">{planData?.trialDays}-day free trial</Button>
              </div>

              <Text as="p" variant="bodyMd" tone="subdued" style={{ marginTop: "8px" }}>
                Lorem ipsum
              </Text>

              <div style={{ marginTop: "12px" }}>
                <ProgressBar progress={planData?.usageProgress ?? 0} size="small" />
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginTop: "8px",
                }}
              >
                <div style={{ marginBottom: "12px" }}>
                  <Text as="p" variant="bodySm" tone="subdued">
                    Refreshes on the {planData?.refreshDate}
                  </Text>
                </div>
                <Text as="p" variant="bodySm" tone="subdued">
                  {planData?.usage}
                </Text>
              </div>

              <div style={{ marginBottom: "12px" }}>
                <Text as="p" variant="bodySm" tone="subdued" style={{ marginTop: "8px" }}>
                  Show {planData?.reviewsPerProduct} reviews per product
                </Text>
              </div>

              <div style={{ marginTop: "12px", marginBottom: "12px" }}>
                <ProgressBar progress={planData?.featureProgress ?? 0} size="small" tone="primary" />
              </div>

              <div style={{ marginBottom: "8px", marginTop: "20px" }}>
                <Divider />
              </div>

              <div style={{ marginBottom: "12px" }}>
                <Text variant="headingSm" as="h3">
                  Growth features
                </Text>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                {planData?.growthFeatures?.map((feature) => (
                  <div
                    key={feature}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "8px",
                    }}
                  >
                    <div style={{ marginTop: "2px" }}>
                      <Icon source={CheckIcon} tone="base" />
                    </div>
                    <Text as="p" variant="bodyMd">
                      {feature}
                    </Text>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Setting;

