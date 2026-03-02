import React from "react";
import {
  Text,
  Badge,
  Icon,
  BlockStack,
  InlineStack,
  Box,
  Divider,
  ProgressBar,
} from "@shopify/polaris";
import { StarFilledIcon, CheckIcon } from "@shopify/polaris-icons";

export default function TestimonialSection() {
  return (
    <div className="max-w-full mx-auto bg-white">
      <Box padding="600">
        <BlockStack gap="400">
          <InlineStack align="space-between" blockAlign="start" wrap={false}>
            <InlineStack gap="300" blockAlign="center" wrap={false}>
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center text-gray-700 font-semibold text-base">
                  JH
                </div>
              </div>
              <BlockStack gap="100">
                <InlineStack gap="200" blockAlign="center">
                  <Text as="h3" variant="headingSm" fontWeight="semibold">
                    Jason H.
                  </Text>
                  <InlineStack gap="100" blockAlign="center">
                    <Icon source={CheckIcon} tone="success" />
                    <Text as="span" variant="bodySm" tone="subdued">
                      Verified purchase
                    </Text>
                  </InlineStack>
                </InlineStack>
                <Text as="p" variant="bodySm" tone="subdued">
                  2 days ago
                </Text>
              </BlockStack>
            </InlineStack>

            <InlineStack gap="050">
              {[...Array(5)].map((_, index) => (
                <Icon
                  key={`star-${index}`}
                  source={StarFilledIcon}
                  tone="warning"
                />
              ))}
            </InlineStack>
          </InlineStack>

          <BlockStack gap="200">
            <InlineStack gap="200" blockAlign="center">
              <Text as="span" variant="bodySm" tone="subdued">
                Item type:
              </Text>
              <Text as="span" variant="bodySm">
                Small/white
              </Text>
            </InlineStack>
            <InlineStack gap="200" blockAlign="center">
              <Text as="span" variant="bodySm" tone="subdued">
                Value for Money:
              </Text>
              <Text as="span" variant="bodySm">
                Poor, diergeci, dsnag
              </Text>
            </InlineStack>
            <InlineStack gap="200" blockAlign="center">
              <Text as="span" variant="bodySm" tone="subdued">
                Value for Money:
              </Text>
              <Text as="span" variant="bodySm">
                Poor
              </Text>
            </InlineStack>
          </BlockStack>

          <Divider />

          <Text as="h4" variant="headingMd" fontWeight="semibold">
            Exceptional Insulation
          </Text>

          <Text as="p" variant="bodyMd">
            On Chihuahua 1.8 kg, size S is not much small. There is not much in
            the chest. But it looks good. The material is good, warm. Next time
            I will take m.
          </Text>

          <InlineStack gap="300">
            {[1, 2, 3].map((img) => (
              <div
                key={`img-${img}`}
                className="w-28 h-28 rounded-lg overflow-hidden"
              >
                <img
                  src={`https://picsum.photos/seed/${img}/200/200`}
                  alt={`Review ${img}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </InlineStack>

          <BlockStack gap="400">
            <BlockStack gap="200">
              <InlineStack align="space-between">
                <Text as="p" variant="bodyMd" fontWeight="medium">
                  Value for Money
                </Text>
                <Text as="p" variant="bodyMd" fontWeight="medium">
                  Shopping experience
                </Text>
              </InlineStack>
              <InlineStack gap="600" blockAlign="center">
                <div className="flex-1">
                  <ProgressBar progress={34} tone="primary" size="small" />
                  <InlineStack align="space-between">
                    <Text as="span" variant="bodySm" tone="subdued">
                      Poor
                    </Text>
                    <Text as="span" variant="bodySm" tone="subdued">
                      Excellent
                    </Text>
                  </InlineStack>
                </div>

                <div className="flex-1">
                  <ProgressBar progress={76} tone="primary" size="small" />
                  <InlineStack align="space-between">
                    <Text as="span" variant="bodySm" tone="subdued">
                      Low
                    </Text>
                    <Text as="span" variant="bodySm" tone="subdued">
                      Perfect
                    </Text>
                  </InlineStack>
                </div>

                <Text as="span" variant="bodyMd" tone="subdued">
                  High
                </Text>
              </InlineStack>
            </BlockStack>
          </BlockStack>

          <Divider />

          <Box
            background="bg-surface-secondary"
            padding="400"
            borderRadius="200"
          >
            <BlockStack gap="200">
              <Text as="p" variant="bodyMd" fontWeight="semibold">
                Asad Practice Store
              </Text>
              <Text as="p" variant="bodyMd">
                Thank you for your visit and feel free to contact me if you
                encounter any questions.
              </Text>
            </BlockStack>
          </Box>
        </BlockStack>
      </Box>
    </div>
  );
}
