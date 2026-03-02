import { Page } from "@shopify/polaris";
import { TitleBar } from "@shopify/app-bridge-react";

export default function HomePage() {
  return (
    <Page>
      <TitleBar title="App" />
      <p>Welcome. Build your app from here.</p>
    </Page>
  );
}
