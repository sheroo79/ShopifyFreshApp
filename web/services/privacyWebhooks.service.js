// @ts-check
import { DeliveryMethod } from "@shopify/shopify-api";

/**
 * Mandatory GDPR privacy webhook handlers.
 * @type {{ [key: string]: import("@shopify/shopify-api").WebhookHandler }}
 */
export default {
  CUSTOMERS_DATA_REQUEST: {
    deliveryMethod: DeliveryMethod.Http,
    callbackUrl: "/api/webhooks",
    callback: async (_topic, _shop, body, _webhookId) => {
      const payload = JSON.parse(body);
      // Handle customers data request: payload contains shop_id, customer, orders_requested, data_request
      void payload;
    },
  },

  CUSTOMERS_REDACT: {
    deliveryMethod: DeliveryMethod.Http,
    callbackUrl: "/api/webhooks",
    callback: async (_topic, _shop, body, _webhookId) => {
      const payload = JSON.parse(body);
      // Handle customer redact: payload contains shop_id, customer, orders_to_redact
      void payload;
    },
  },

  SHOP_REDACT: {
    deliveryMethod: DeliveryMethod.Http,
    callbackUrl: "/api/webhooks",
    callback: async (_topic, _shop, body, _webhookId) => {
      const payload = JSON.parse(body);
      // Handle shop redact: payload contains shop_id, shop_domain
      void payload;
    },
  },
};
