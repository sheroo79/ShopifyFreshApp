import React, { useState } from "react";
import {
  Card,
  Text,
  Button,
  TextField,
  Checkbox,
  Badge,
  Divider,
  Icon,
  BlockStack,
  InlineStack,
} from "@shopify/polaris";
import { SearchIcon, RefreshIcon } from "@shopify/polaris-icons";

const EligibleCriteria = () => {
  const [minReviews, setMinReviews] = useState("2");
  const [maxReviews, setMaxReviews] = useState("20");
  const [activeProducts, setActiveProducts] = useState(true);
  const [draftProducts, setDraftProducts] = useState(true);
  const [archiveProducts, setArchiveProducts] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProducts, setSelectedProducts] = useState([1, 2, 3]);

  const products = [
    {
      id: 1,
      title: "Bluetooth Headphones Over Ear, 65H Playtime",
      reviews: 2,
      status: "Active",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=200&fit=crop",
    },
    {
      id: 2,
      title: "Bluetooth Headphones Over Ear, 65H Playtime",
      reviews: 2,
      status: "Active",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=200&fit=crop",
    },
    {
      id: 3,
      title: "Bluetooth Headphones Over Ear, 65H Playtime",
      reviews: 2,
      status: "Active",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=200&fit=crop",
    },
  ];

  const handleMinChange = (value) => {
    const numValue = parseInt(value, 10) || 2;
    if (numValue >= 2 && numValue <= 1000) setMinReviews(value);
  };

  const handleMaxChange = (value) => {
    const numValue = parseInt(value, 10) || 2;
    if (numValue >= 2 && numValue <= 1000) setMaxReviews(value);
  };

  const handleSearchChange = (value) => setSearchQuery(value);

  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      (activeProducts && p.status === "Active") ||
      (draftProducts && p.status === "Draft") ||
      (archiveProducts && p.status === "Archive");
    return matchesSearch && matchesStatus;
  });

  const totalEligibleProducts = products.length;
  const filteredOutCount = 28;

  const toggleSelectAll = () => {
    if (selectedProducts.length === filteredProducts.length) {
      setSelectedProducts([]);
    } else {
      setSelectedProducts(filteredProducts.map((p) => p.id));
    }
  };

  const handleToggleProduct = (id) => {
    if (selectedProducts.includes(id)) {
      setSelectedProducts(selectedProducts.filter((pid) => pid !== id));
    } else {
      setSelectedProducts([...selectedProducts, id]);
    }
  };

  const renderCurrentFilters = () => {
    const filters = [];

    filters.push(
      <Badge key="min-reviews" tone="default">
        Min. {minReviews} reviews
      </Badge>
    );

    if (draftProducts)
      filters.push(
        <Badge key="draft" tone="attention">
          Draft
        </Badge>
      );
    if (activeProducts)
      filters.push(
        <Badge key="active" tone="success">
          Active
        </Badge>
      );
    if (archiveProducts)
      filters.push(
        <Badge key="archive" tone="info">
          Archive
        </Badge>
      );

    return filters;
  };

  return (
    <Card>
      <div style={{ padding: "8px" }}>
        <BlockStack gap="400">
          <BlockStack gap="200">
            <Text variant="headingMd" as="h2">
              Eligible Criteria
            </Text>
            <Text variant="bodySm" tone="subdued">
              Choose the products to process and define the minimum review count for eligibility.
            </Text>
          </BlockStack>

          <div
            style={{
              border: "1px solid #e5e7eb",
              borderRadius: "8px",
              padding: "24px",
            }}
          >
            <BlockStack gap="400">
              <BlockStack gap="200">
                <Text variant="headingMd" as="h3" fontWeight="bold">
                  Minimum Number of Reviews
                </Text>
                <Text variant="bodySm" tone="subdued">
                  Product must meet the minimum review count to be eligible.
                </Text>
                <Text variant="bodySm" tone="subdued" fontWeight="bold">
                  Range: 2-1000
                </Text>
              </BlockStack>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "16px",
                }}
              >
                <TextField label="Min. Reviews" type="number" value={minReviews} onChange={handleMinChange} />
                <TextField label="Max. Reviews" type="number" value={maxReviews} onChange={handleMaxChange} />
              </div>

              <Divider />

              <BlockStack gap="300">
                <BlockStack gap="200">
                  <Text variant="headingMd" as="h3" fontWeight="bold">
                    Product Status Filters
                  </Text>
                  <Text variant="bodySm" tone="subdued">
                    Only products with selected statuses will be shown. At least one status must be selected.
                  </Text>
                </BlockStack>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr 1fr",
                    gap: "16px",
                  }}
                >
                  <BlockStack gap="100">
                    <Checkbox
                      label="Active Products"
                      checked={activeProducts}
                      onChange={(value) => setActiveProducts(value)}
                    />
                    <div style={{ marginLeft: "28px" }}>
                      <Text variant="bodySm" tone="subdued">
                        Currently published and visible in store.
                      </Text>
                    </div>
                  </BlockStack>

                  <BlockStack gap="100">
                    <Checkbox
                      label="Draft Products"
                      checked={draftProducts}
                      onChange={(value) => setDraftProducts(value)}
                    />
                    <div style={{ marginLeft: "28px" }}>
                      <Text variant="bodySm" tone="subdued">
                        Saved but not yet published.
                      </Text>
                    </div>
                  </BlockStack>

                  <BlockStack gap="100">
                    <Checkbox
                      label="Archive Products"
                      checked={archiveProducts}
                      onChange={(value) => setArchiveProducts(value)}
                    />
                    <div style={{ marginLeft: "28px" }}>
                      <Text variant="bodySm" tone="subdued">
                        Hidden and not active in store.
                      </Text>
                    </div>
                  </BlockStack>
                </div>
              </BlockStack>

              <Divider />

              <BlockStack gap="300">
                <Text variant="headingMd" as="h3" fontWeight="bold">
                  Current Filters:
                </Text>
                <InlineStack gap="200" wrap>
                  {renderCurrentFilters()}
                </InlineStack>
              </BlockStack>

              <Divider />

              <InlineStack
                gap="300"
                align="space-between"
                blockAlign="center"
                style={{ flexWrap: "wrap" }}
              >
                <div style={{ flex: 1 }}>
                  <TextField
                    placeholder="Search Products"
                    value={searchQuery}
                    onChange={handleSearchChange}
                    prefix={<Icon source={SearchIcon} />}
                  />
                </div>
                <Button onClick={toggleSelectAll}>
                  {selectedProducts.length === filteredProducts.length && filteredProducts.length > 0
                    ? "Deselect All"
                    : "Select All"}
                </Button>
              </InlineStack>

              <div
                style={{
                  backgroundColor: "#fff",
                  border: "1px solid #e5e7eb",
                  borderRadius: "8px",
                  overflow: "hidden",
                }}
              >
                {filteredProducts.map((product, index) => (
                  <div key={product.id}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "16px",
                      }}
                    >
                      <InlineStack gap="400" blockAlign="center">
                        <Checkbox
                          checked={selectedProducts.includes(product.id)}
                          onChange={() => handleToggleProduct(product.id)}
                        />
                        <img
                          src={product.image}
                          alt={product.title}
                          style={{
                            width: "56px",
                            height: "56px",
                            objectFit: "cover",
                            borderRadius: "6px",
                            border: "1px solid #e5e7eb",
                          }}
                        />
                        <BlockStack gap="100">
                          <Text variant="bodyMd" fontWeight="semibold">
                            {product.title}
                          </Text>
                          <Text variant="bodySm" tone="subdued">
                            {product.reviews} Reviews
                          </Text>
                        </BlockStack>
                      </InlineStack>

                      <Badge tone="success">● {product.status}</Badge>
                    </div>
                    {index < filteredProducts.length - 1 && <Divider />}
                  </div>
                ))}
              </div>
            </BlockStack>
          </div>

          <InlineStack
            align="space-between"
            blockAlign="start"
            gap="400"
            style={{ flexWrap: "wrap" }}
          >
            <BlockStack gap="100">
              <Text variant="bodySm" tone="subdued">
                {selectedProducts.length} of {totalEligibleProducts} eligible products selected for processing.
              </Text>
              <Text variant="bodySm" tone="subdued">
                {filteredOutCount} products filtered out (require {minReviews}+ reviews and selected statuses).
              </Text>
            </BlockStack>

            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <Button size="large">Generate Summaries</Button>
              <Button variant="primary" icon={RefreshIcon} />
            </div>
          </InlineStack>
        </BlockStack>
      </div>
    </Card>
  );
};

export default EligibleCriteria;

