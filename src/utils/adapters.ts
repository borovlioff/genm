// utils/adapters.ts
export const DatabaseAdapters = {
  InMemory: false,
  JSON: false,
  MongoDB: false,
  MySQL: false,
  PostgreSQL: false,
  Redis: false,
} as const;

export const RestAPIAdapters = {
  none: false,
  http: false,
  express: false,
  fastify: false,
  echo: false,
  swagger: false,
} as const;

export const RpcAdapters = {
  none: false,
  grpc: false,
  'json-rpc': false,
} as const;

export const MqAdapters = {
  none: false,
  RabbitMQ: false,
  RedisPubSub: false,
  Kafka: false,
  ActiveMQ: false,
  NATS: false,
} as const;

export const LoggerAdapters = {
  console: false,
  FileLogger: false,
  Winston: false,
  grafana: false,
} as const;

export type DatabaseAdapters = typeof DatabaseAdapters;
export type RestAPIAdapters = typeof RestAPIAdapters;
export type RpcAdapters = typeof RpcAdapters;
export type MqAdapters = typeof MqAdapters;
export type LoggerAdapters = typeof LoggerAdapters;

export type DatabaseAdapterKey = keyof DatabaseAdapters;
export type RestAPIAdapterKey = keyof RestAPIAdapters;
export type RpcAdapterKey = keyof RpcAdapters;
export type MqAdapterKey = keyof MqAdapters;
export type LoggerAdapterKey = keyof LoggerAdapters;