import type { OrderedDeliveryPolicy } from "./client/types.gen";

type Immutable<Value> = Value extends object
  ? { readonly [Key in keyof Value]: Immutable<Value[Key]> }
  : Value;

/** Build a reusable WhatsApp → email policy for a unified send or a Journey. */
export function make<
  const WhatsApp extends Readonly<OrderedDeliveryPolicy[0]>,
  const Email extends Readonly<OrderedDeliveryPolicy[1]>,
>(whatsapp: WhatsApp, email: Email): readonly [Immutable<WhatsApp>, Immutable<Email>];
export function make(
  whatsapp: OrderedDeliveryPolicy[0],
  email: OrderedDeliveryPolicy[1],
): OrderedDeliveryPolicy {
  const from = email.from === undefined ? {} : { from: Object.freeze({ ...email.from }) };
  const when = Object.freeze([...email.when] as const);
  return Object.freeze([
    Object.freeze({ ...whatsapp }),
    Object.freeze({ ...email, ...from, when }),
  ] as const);
}
