import { Page } from "@shopify/polaris";
import { TitleBar } from "@shopify/app-bridge-react";

import TrustooReviews from "../components/TrustooReviews";
import Widget from "../components/Widget";
import Dashboard from "../components/Dashboard";
import Setting from "../components/Setting";
import WidgetsDashboard from "../components/WidgetsDashboard";

export default function HomePage() {
  return (
    <Page fullWidth>
      <TitleBar title="Trustoo Reviews" />
      <TrustooReviews />
      <Widget />
      <Dashboard />
      <Setting />
      <WidgetsDashboard />
    </Page>
  );
}
