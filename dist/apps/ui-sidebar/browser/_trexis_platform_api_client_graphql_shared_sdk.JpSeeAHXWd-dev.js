import {
  ApolloError,
  ApolloLink,
  InMemoryCache,
  Observable,
  PROTOCOL_ERRORS_SYMBOL,
  getMainDefinition,
  graphQLResultHasProtocolErrors,
  isNonNullObject,
  print,
  split
} from "./chunk-ALIADD4U.js";
import {
  __assign,
  __extends,
  __rest
} from "./chunk-PNZKZA34.js";
import {
  __async,
  __asyncGenerator,
  __await,
  __spreadValues
} from "./chunk-IXL2SUOM.js";

// node_modules/@trexis/platform-api-client-graphql-shared-sdk/fesm2022/trexis-platform-api-client-graphql-shared-sdk.mjs
import * as i0 from "@angular/core";
import { InjectionToken, inject, Inject, Injectable } from "@angular/core";

// node_modules/@apollo/client/link/error/index.js
function onError(errorHandler) {
  return new ApolloLink(function(operation, forward) {
    return new Observable(function(observer) {
      var sub;
      var retriedSub;
      var retriedResult;
      try {
        sub = forward(operation).subscribe({
          next: function(result) {
            if (result.errors) {
              retriedResult = errorHandler({
                graphQLErrors: result.errors,
                response: result,
                operation,
                forward
              });
            } else if (graphQLResultHasProtocolErrors(result)) {
              retriedResult = errorHandler({
                protocolErrors: result.extensions[PROTOCOL_ERRORS_SYMBOL],
                response: result,
                operation,
                forward
              });
            }
            if (retriedResult) {
              retriedSub = retriedResult.subscribe({
                next: observer.next.bind(observer),
                error: observer.error.bind(observer),
                complete: observer.complete.bind(observer)
              });
              return;
            }
            observer.next(result);
          },
          error: function(networkError) {
            retriedResult = errorHandler({
              operation,
              networkError,
              //Network errors can return GraphQL errors on for example a 403
              graphQLErrors: networkError && networkError.result && networkError.result.errors || void 0,
              forward
            });
            if (retriedResult) {
              retriedSub = retriedResult.subscribe({
                next: observer.next.bind(observer),
                error: observer.error.bind(observer),
                complete: observer.complete.bind(observer)
              });
              return;
            }
            observer.error(networkError);
          },
          complete: function() {
            if (!retriedResult) {
              observer.complete.bind(observer)();
            }
          }
        });
      } catch (e) {
        errorHandler({
          networkError: e,
          operation,
          forward
        });
        observer.error(e);
      }
      return function() {
        if (sub) sub.unsubscribe();
        if (retriedSub) sub.unsubscribe();
      };
    });
  });
}
var ErrorLink = (
  /** @class */
  (function(_super) {
    __extends(ErrorLink2, _super);
    function ErrorLink2(errorHandler) {
      var _this = _super.call(this) || this;
      _this.link = onError(errorHandler);
      return _this;
    }
    ErrorLink2.prototype.request = function(operation, forward) {
      return this.link.request(operation, forward);
    };
    return ErrorLink2;
  })(ApolloLink)
);

// node_modules/@trexis/platform-api-client-graphql-shared-sdk/fesm2022/trexis-platform-api-client-graphql-shared-sdk.mjs
import { HttpLink } from "apollo-angular/http";

// node_modules/@apollo/client/link/context/index.js
function setContext(setter) {
  return new ApolloLink(function(operation, forward) {
    var request = __rest(operation, []);
    return new Observable(function(observer) {
      var handle;
      var closed = false;
      Promise.resolve(request).then(function(req) {
        return setter(req, operation.getContext());
      }).then(operation.setContext).then(function() {
        if (closed) return;
        handle = forward(operation).subscribe({
          next: observer.next.bind(observer),
          error: observer.error.bind(observer),
          complete: observer.complete.bind(observer)
        });
      }).catch(observer.error.bind(observer));
      return function() {
        closed = true;
        if (handle) handle.unsubscribe();
      };
    });
  });
}

// node_modules/@apollo/client/link/subscriptions/index.js
function isLikeCloseEvent(val) {
  return isNonNullObject(val) && "code" in val && "reason" in val;
}
function isLikeErrorEvent(err) {
  var _a;
  return isNonNullObject(err) && ((_a = err.target) === null || _a === void 0 ? void 0 : _a.readyState) === WebSocket.CLOSED;
}
var GraphQLWsLink = (
  /** @class */
  (function(_super) {
    __extends(GraphQLWsLink2, _super);
    function GraphQLWsLink2(client) {
      var _this = _super.call(this) || this;
      _this.client = client;
      return _this;
    }
    GraphQLWsLink2.prototype.request = function(operation) {
      var _this = this;
      return new Observable(function(observer) {
        return _this.client.subscribe(__assign(__assign({}, operation), {
          query: print(operation.query)
        }), {
          next: observer.next.bind(observer),
          complete: observer.complete.bind(observer),
          error: function(err) {
            if (err instanceof Error) {
              return observer.error(err);
            }
            var likeClose = isLikeCloseEvent(err);
            if (likeClose || isLikeErrorEvent(err)) {
              return observer.error(
                // reason will be available on clean closes
                new Error("Socket closed".concat(likeClose ? " with event ".concat(err.code) : "").concat(likeClose ? " ".concat(err.reason) : ""))
              );
            }
            return observer.error(new ApolloError({
              graphQLErrors: Array.isArray(err) ? err : [err]
            }));
          }
          // casting around a wrong type in graphql-ws, which incorrectly expects `Sink<ExecutionResult>`
        });
      });
    };
    return GraphQLWsLink2;
  })(ApolloLink)
);

// node_modules/graphql-ws/dist/common-CGW11Fyb.js
function extendedTypeof(val) {
  if (val === null) {
    return "null";
  }
  if (Array.isArray(val)) {
    return "array";
  }
  return typeof val;
}
function isObject(val) {
  return extendedTypeof(val) === "object";
}
function areGraphQLFormattedErrors(obj) {
  return Array.isArray(obj) && // must be at least one error
  obj.length > 0 && // error has at least a message
  obj.every((ob) => "message" in ob);
}
function limitCloseReason(reason, whenTooLong) {
  return reason.length < 124 ? reason : whenTooLong;
}
var GRAPHQL_TRANSPORT_WS_PROTOCOL = "graphql-transport-ws";
var CloseCode = /* @__PURE__ */ ((CloseCode2) => {
  CloseCode2[CloseCode2["InternalServerError"] = 4500] = "InternalServerError";
  CloseCode2[CloseCode2["InternalClientError"] = 4005] = "InternalClientError";
  CloseCode2[CloseCode2["BadRequest"] = 4400] = "BadRequest";
  CloseCode2[CloseCode2["BadResponse"] = 4004] = "BadResponse";
  CloseCode2[CloseCode2["Unauthorized"] = 4401] = "Unauthorized";
  CloseCode2[CloseCode2["Forbidden"] = 4403] = "Forbidden";
  CloseCode2[CloseCode2["SubprotocolNotAcceptable"] = 4406] = "SubprotocolNotAcceptable";
  CloseCode2[CloseCode2["ConnectionInitialisationTimeout"] = 4408] = "ConnectionInitialisationTimeout";
  CloseCode2[CloseCode2["ConnectionAcknowledgementTimeout"] = 4504] = "ConnectionAcknowledgementTimeout";
  CloseCode2[CloseCode2["SubscriberAlreadyExists"] = 4409] = "SubscriberAlreadyExists";
  CloseCode2[CloseCode2["TooManyInitialisationRequests"] = 4429] = "TooManyInitialisationRequests";
  return CloseCode2;
})(CloseCode || {});
var MessageType = /* @__PURE__ */ ((MessageType2) => {
  MessageType2["ConnectionInit"] = "connection_init";
  MessageType2["ConnectionAck"] = "connection_ack";
  MessageType2["Ping"] = "ping";
  MessageType2["Pong"] = "pong";
  MessageType2["Subscribe"] = "subscribe";
  MessageType2["Next"] = "next";
  MessageType2["Error"] = "error";
  MessageType2["Complete"] = "complete";
  return MessageType2;
})(MessageType || {});
function validateMessage(val) {
  if (!isObject(val)) {
    throw new Error(`Message is expected to be an object, but got ${extendedTypeof(val)}`);
  }
  if (!val.type) {
    throw new Error(`Message is missing the 'type' property`);
  }
  if (typeof val.type !== "string") {
    throw new Error(`Message is expects the 'type' property to be a string, but got ${extendedTypeof(val.type)}`);
  }
  switch (val.type) {
    case "connection_init":
    case "connection_ack":
    case "ping":
    case "pong": {
      if (val.payload != null && !isObject(val.payload)) {
        throw new Error(`"${val.type}" message expects the 'payload' property to be an object or nullish or missing, but got "${val.payload}"`);
      }
      break;
    }
    case "subscribe": {
      if (typeof val.id !== "string") {
        throw new Error(`"${val.type}" message expects the 'id' property to be a string, but got ${extendedTypeof(val.id)}`);
      }
      if (!val.id) {
        throw new Error(`"${val.type}" message requires a non-empty 'id' property`);
      }
      if (!isObject(val.payload)) {
        throw new Error(`"${val.type}" message expects the 'payload' property to be an object, but got ${extendedTypeof(val.payload)}`);
      }
      if (typeof val.payload.query !== "string") {
        throw new Error(`"${val.type}" message payload expects the 'query' property to be a string, but got ${extendedTypeof(val.payload.query)}`);
      }
      if (val.payload.variables != null && !isObject(val.payload.variables)) {
        throw new Error(`"${val.type}" message payload expects the 'variables' property to be a an object or nullish or missing, but got ${extendedTypeof(val.payload.variables)}`);
      }
      if (val.payload.operationName != null && extendedTypeof(val.payload.operationName) !== "string") {
        throw new Error(`"${val.type}" message payload expects the 'operationName' property to be a string or nullish or missing, but got ${extendedTypeof(val.payload.operationName)}`);
      }
      if (val.payload.extensions != null && !isObject(val.payload.extensions)) {
        throw new Error(`"${val.type}" message payload expects the 'extensions' property to be a an object or nullish or missing, but got ${extendedTypeof(val.payload.extensions)}`);
      }
      break;
    }
    case "next": {
      if (typeof val.id !== "string") {
        throw new Error(`"${val.type}" message expects the 'id' property to be a string, but got ${extendedTypeof(val.id)}`);
      }
      if (!val.id) {
        throw new Error(`"${val.type}" message requires a non-empty 'id' property`);
      }
      if (!isObject(val.payload)) {
        throw new Error(`"${val.type}" message expects the 'payload' property to be an object, but got ${extendedTypeof(val.payload)}`);
      }
      break;
    }
    case "error": {
      if (typeof val.id !== "string") {
        throw new Error(`"${val.type}" message expects the 'id' property to be a string, but got ${extendedTypeof(val.id)}`);
      }
      if (!val.id) {
        throw new Error(`"${val.type}" message requires a non-empty 'id' property`);
      }
      if (!areGraphQLFormattedErrors(val.payload)) {
        throw new Error(`"${val.type}" message expects the 'payload' property to be an array of GraphQL errors, but got ${JSON.stringify(val.payload)}`);
      }
      break;
    }
    case "complete": {
      if (typeof val.id !== "string") {
        throw new Error(`"${val.type}" message expects the 'id' property to be a string, but got ${extendedTypeof(val.id)}`);
      }
      if (!val.id) {
        throw new Error(`"${val.type}" message requires a non-empty 'id' property`);
      }
      break;
    }
    default:
      throw new Error(`Invalid message 'type' property "${val.type}"`);
  }
  return val;
}
function parseMessage(data, reviver) {
  return validateMessage(typeof data === "string" ? JSON.parse(data, reviver) : data);
}
function stringifyMessage(msg, replacer) {
  validateMessage(msg);
  return JSON.stringify(msg, replacer);
}

// node_modules/graphql-ws/dist/client.js
function createClient(options) {
  const {
    url,
    connectionParams,
    lazy = true,
    onNonLazyError = console.error,
    lazyCloseTimeout: lazyCloseTimeoutMs = 0,
    keepAlive = 0,
    disablePong,
    connectionAckWaitTimeout = 0,
    retryAttempts = 5,
    retryWait = function randomisedExponentialBackoff(retries2) {
      return __async(this, null, function* () {
        const retryDelaySeconds = Math.pow(2, retries2);
        yield new Promise((resolve) => setTimeout(resolve, retryDelaySeconds * 1e3 + // add random timeout from 300ms to 3s
        Math.floor(Math.random() * (3e3 - 300) + 300)));
      });
    },
    shouldRetry = isLikeCloseEvent2,
    on,
    webSocketImpl,
    /**
     * Generates a v4 UUID to be used as the ID using `Math`
     * as the random number generator. Supply your own generator
     * in case you need more uniqueness.
     *
     * Reference: https://gist.github.com/jed/982883
     */
    generateID = function generateUUID() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
        const r = Math.random() * 16 | 0, v = c == "x" ? r : r & 3 | 8;
        return v.toString(16);
      });
    },
    jsonMessageReplacer: replacer,
    jsonMessageReviver: reviver
  } = options;
  let ws;
  if (webSocketImpl) {
    if (!isWebSocket(webSocketImpl)) {
      throw new Error("Invalid WebSocket implementation provided");
    }
    ws = webSocketImpl;
  } else if (typeof WebSocket !== "undefined") {
    ws = WebSocket;
  } else if (typeof global !== "undefined") {
    ws = global.WebSocket || // @ts-expect-error: Support more browsers
    global.MozWebSocket;
  } else if (typeof window !== "undefined") {
    ws = window.WebSocket || // @ts-expect-error: Support more browsers
    window.MozWebSocket;
  }
  if (!ws) throw new Error("WebSocket implementation missing; on Node you can `import WebSocket from 'ws';` and pass `webSocketImpl: WebSocket` to `createClient`");
  const WebSocketImpl = ws;
  const emitter = (() => {
    const message = /* @__PURE__ */ (() => {
      const listeners2 = {};
      return {
        on(id, listener) {
          listeners2[id] = listener;
          return () => {
            delete listeners2[id];
          };
        },
        emit(message2) {
          if ("id" in message2) listeners2[message2.id]?.(message2);
        }
      };
    })();
    const listeners = {
      connecting: on?.connecting ? [on.connecting] : [],
      opened: on?.opened ? [on.opened] : [],
      connected: on?.connected ? [on.connected] : [],
      ping: on?.ping ? [on.ping] : [],
      pong: on?.pong ? [on.pong] : [],
      message: on?.message ? [message.emit, on.message] : [message.emit],
      closed: on?.closed ? [on.closed] : [],
      error: on?.error ? [on.error] : []
    };
    return {
      onMessage: message.on,
      on(event, listener) {
        const l = listeners[event];
        l.push(listener);
        return () => {
          l.splice(l.indexOf(listener), 1);
        };
      },
      emit(event, ...args) {
        for (const listener of [...listeners[event]]) {
          listener(...args);
        }
      }
    };
  })();
  function errorOrClosed(cb) {
    const listening = [
      // errors are fatal and more critical than close events, throw them first
      emitter.on("error", (err) => {
        listening.forEach((unlisten) => unlisten());
        cb(err);
      }),
      // closes can be graceful and not fatal, throw them second (if error didnt throw)
      emitter.on("closed", (event) => {
        listening.forEach((unlisten) => unlisten());
        cb(event);
      })
    ];
  }
  let connecting, locks = 0, lazyCloseTimeout, retrying = false, retries = 0, disposed = false;
  function connect() {
    return __async(this, null, function* () {
      clearTimeout(lazyCloseTimeout);
      const [socket, throwOnClose] = yield connecting ?? (connecting = new Promise((connected, denied) => (() => __async(null, null, function* () {
        if (retrying) {
          yield retryWait(retries);
          if (!locks) {
            connecting = void 0;
            return denied({
              code: 1e3,
              reason: "All Subscriptions Gone"
            });
          }
          retries++;
        }
        emitter.emit("connecting", retrying);
        const socket2 = new WebSocketImpl(typeof url === "function" ? yield url() : url, GRAPHQL_TRANSPORT_WS_PROTOCOL);
        let connectionAckTimeout, queuedPing;
        function enqueuePing() {
          if (isFinite(keepAlive) && keepAlive > 0) {
            clearTimeout(queuedPing);
            queuedPing = setTimeout(() => {
              if (socket2.readyState === WebSocketImpl.OPEN) {
                socket2.send(stringifyMessage({
                  type: MessageType.Ping
                }));
                emitter.emit("ping", false, void 0);
              }
            }, keepAlive);
          }
        }
        errorOrClosed((errOrEvent) => {
          connecting = void 0;
          clearTimeout(connectionAckTimeout);
          clearTimeout(queuedPing);
          denied(errOrEvent);
          if (errOrEvent instanceof TerminatedCloseEvent) {
            socket2.close(4499, "Terminated");
            socket2.onerror = null;
            socket2.onclose = null;
          }
        });
        socket2.onerror = (err) => emitter.emit("error", err);
        socket2.onclose = (event) => emitter.emit("closed", event);
        socket2.onopen = () => __async(null, null, function* () {
          try {
            emitter.emit("opened", socket2);
            const payload = typeof connectionParams === "function" ? yield connectionParams() : connectionParams;
            if (socket2.readyState !== WebSocketImpl.OPEN) return;
            socket2.send(stringifyMessage(payload ? {
              type: MessageType.ConnectionInit,
              payload
            } : {
              type: MessageType.ConnectionInit
              // payload is completely absent if not provided
            }, replacer));
            if (isFinite(connectionAckWaitTimeout) && connectionAckWaitTimeout > 0) {
              connectionAckTimeout = setTimeout(() => {
                socket2.close(CloseCode.ConnectionAcknowledgementTimeout, "Connection acknowledgement timeout");
              }, connectionAckWaitTimeout);
            }
            enqueuePing();
          } catch (err) {
            emitter.emit("error", err);
            socket2.close(CloseCode.InternalClientError, limitCloseReason(err instanceof Error ? err.message : String(err), "Internal client error"));
          }
        });
        let acknowledged = false;
        socket2.onmessage = ({
          data
        }) => {
          try {
            const message = parseMessage(data, reviver);
            emitter.emit("message", message);
            if (message.type === "ping" || message.type === "pong") {
              emitter.emit(message.type, true, message.payload);
              if (message.type === "pong") {
                enqueuePing();
              } else if (!disablePong) {
                socket2.send(stringifyMessage(message.payload ? {
                  type: MessageType.Pong,
                  payload: message.payload
                } : {
                  type: MessageType.Pong
                  // payload is completely absent if not provided
                }));
                emitter.emit("pong", false, message.payload);
              }
              return;
            }
            if (acknowledged) return;
            if (message.type !== MessageType.ConnectionAck) throw new Error(`First message cannot be of type ${message.type}`);
            clearTimeout(connectionAckTimeout);
            acknowledged = true;
            emitter.emit("connected", socket2, message.payload, retrying);
            retrying = false;
            retries = 0;
            connected([socket2, new Promise((_, reject) => errorOrClosed(reject))]);
          } catch (err) {
            socket2.onmessage = null;
            emitter.emit("error", err);
            socket2.close(CloseCode.BadResponse, limitCloseReason(err instanceof Error ? err.message : String(err), "Bad response"));
          }
        };
      }))()));
      if (socket.readyState === WebSocketImpl.CLOSING) yield throwOnClose;
      let release = () => {
      };
      const released = new Promise((resolve) => release = resolve);
      return [socket, release, Promise.race([
        // wait for
        released.then(() => {
          if (!locks) {
            const complete = () => socket.close(1e3, "Normal Closure");
            if (isFinite(lazyCloseTimeoutMs) && lazyCloseTimeoutMs > 0) {
              lazyCloseTimeout = setTimeout(() => {
                if (socket.readyState === WebSocketImpl.OPEN) complete();
              }, lazyCloseTimeoutMs);
            } else {
              complete();
            }
          }
        }),
        // or
        throwOnClose
      ])];
    });
  }
  function shouldRetryConnectOrThrow(errOrCloseEvent) {
    if (isLikeCloseEvent2(errOrCloseEvent) && (isFatalInternalCloseCode(errOrCloseEvent.code) || [
      CloseCode.InternalServerError,
      CloseCode.InternalClientError,
      CloseCode.BadRequest,
      CloseCode.BadResponse,
      CloseCode.Unauthorized,
      // CloseCode.Forbidden, might grant access out after retry
      CloseCode.SubprotocolNotAcceptable,
      // CloseCode.ConnectionInitialisationTimeout, might not time out after retry
      // CloseCode.ConnectionAcknowledgementTimeout, might not time out after retry
      CloseCode.SubscriberAlreadyExists,
      CloseCode.TooManyInitialisationRequests
      // 4499, // Terminated, probably because the socket froze, we want to retry
    ].includes(errOrCloseEvent.code))) throw errOrCloseEvent;
    if (disposed) return false;
    if (isLikeCloseEvent2(errOrCloseEvent) && errOrCloseEvent.code === 1e3) return locks > 0;
    if (!retryAttempts || retries >= retryAttempts) throw errOrCloseEvent;
    if (!shouldRetry(errOrCloseEvent)) throw errOrCloseEvent;
    return retrying = true;
  }
  if (!lazy) {
    (() => __async(null, null, function* () {
      locks++;
      for (; ; ) {
        try {
          const [, , throwOnClose] = yield connect();
          yield throwOnClose;
        } catch (errOrCloseEvent) {
          try {
            if (!shouldRetryConnectOrThrow(errOrCloseEvent)) return;
          } catch (errOrCloseEvent2) {
            return onNonLazyError?.(errOrCloseEvent2);
          }
        }
      }
    }))();
  }
  function subscribe(payload, sink) {
    const id = generateID(payload);
    let done = false, errored = false, releaser = () => {
      locks--;
      done = true;
    };
    (() => __async(null, null, function* () {
      locks++;
      for (; ; ) {
        try {
          const [socket, release, waitForReleaseOrThrowOnClose] = yield connect();
          if (done) return release();
          const unlisten = emitter.onMessage(id, (message) => {
            switch (message.type) {
              case MessageType.Next: {
                sink.next(message.payload);
                return;
              }
              case MessageType.Error: {
                errored = true, done = true;
                sink.error(message.payload);
                releaser();
                return;
              }
              case MessageType.Complete: {
                done = true;
                releaser();
                return;
              }
            }
          });
          socket.send(stringifyMessage({
            id,
            type: MessageType.Subscribe,
            payload
          }, replacer));
          releaser = () => {
            if (!done && socket.readyState === WebSocketImpl.OPEN) socket.send(stringifyMessage({
              id,
              type: MessageType.Complete
            }, replacer));
            locks--;
            done = true;
            release();
          };
          yield waitForReleaseOrThrowOnClose.finally(unlisten);
          return;
        } catch (errOrCloseEvent) {
          if (!shouldRetryConnectOrThrow(errOrCloseEvent)) return;
        }
      }
    }))().then(() => {
      if (!errored) sink.complete();
    }).catch((err) => {
      sink.error(err);
    });
    return () => {
      if (!done) releaser();
    };
  }
  return {
    on: emitter.on,
    subscribe,
    iterate(request) {
      const pending = [];
      const deferred = {
        done: false,
        error: null,
        resolve: () => {
        }
      };
      const dispose = subscribe(request, {
        next(val) {
          pending.push(val);
          deferred.resolve();
        },
        error(err) {
          deferred.done = true;
          deferred.error = err;
          deferred.resolve();
        },
        complete() {
          deferred.done = true;
          deferred.resolve();
        }
      });
      const iterator = (function iterator2() {
        return __asyncGenerator(this, null, function* () {
          for (; ; ) {
            if (!pending.length) {
              yield new __await(new Promise((resolve) => deferred.resolve = resolve));
            }
            while (pending.length) {
              yield pending.shift();
            }
            if (deferred.error) {
              throw deferred.error;
            }
            if (deferred.done) {
              return;
            }
          }
        });
      })();
      iterator.throw = (err) => __async(null, null, function* () {
        if (!deferred.done) {
          deferred.done = true;
          deferred.error = err;
          deferred.resolve();
        }
        return {
          done: true,
          value: void 0
        };
      });
      iterator.return = () => __async(null, null, function* () {
        dispose();
        return {
          done: true,
          value: void 0
        };
      });
      return iterator;
    },
    dispose() {
      return __async(this, null, function* () {
        disposed = true;
        if (connecting) {
          const [socket] = yield connecting;
          socket.close(1e3, "Normal Closure");
        }
      });
    },
    terminate() {
      if (connecting) {
        emitter.emit("closed", new TerminatedCloseEvent());
      }
    }
  };
}
var TerminatedCloseEvent = class extends Error {
  name = "TerminatedCloseEvent";
  message = "4499: Terminated";
  code = 4499;
  reason = "Terminated";
  wasClean = false;
};
function isLikeCloseEvent2(val) {
  return isObject(val) && "code" in val && "reason" in val;
}
function isFatalInternalCloseCode(code) {
  if ([
    1e3,
    // Normal Closure is not an erroneous close code
    1001,
    // Going Away
    1006,
    // Abnormal Closure
    1005,
    // No Status Received
    1012,
    // Service Restart
    1013,
    // Try Again Later
    1014
    // Bad Gateway
  ].includes(code)) return false;
  return code >= 1e3 && code <= 1999;
}
function isWebSocket(val) {
  return typeof val === "function" && "constructor" in val && "CLOSED" in val && "CLOSING" in val && "CONNECTING" in val && "OPEN" in val;
}

// node_modules/graphql-ws/dist/index.js
import "graphql";

// node_modules/@trexis/platform-api-client-graphql-shared-sdk/fesm2022/trexis-platform-api-client-graphql-shared-sdk.mjs
import * as Apollo from "apollo-angular";
import { APOLLO_OPTIONS, provideApollo, APOLLO_NAMED_OPTIONS, gql } from "apollo-angular";
var GRAPHQL_ENDPOINTS = new InjectionToken("TREXIS_GRAPHQL_ENDPOINTS");
var GRAPHQL_CACHE_TYPE_POLICIES = new InjectionToken("TREXIS_GRAPHQL_CACHE_TYPE_POLICIES");
var AUTH_TOKEN_PROVIDER = new InjectionToken("TREXIS_AUTH_TOKEN_PROVIDER");
var EXTRA_HEADERS_PROVIDER = new InjectionToken("TREXIS_EXTRA_HEADERS_PROVIDER");
var TRANSMIT_HEADER_PROVIDER = new InjectionToken("TREXIS_TRANSMIT_HEADER_PROVIDER");
var CORRELATION_ID_FN = new InjectionToken("TREXIS_CORRELATION_ID_FN");
function getDefaultTypePolicies() {
  return {
    // Balances and Account
    Balances: {
      fields: {
        cashBalance: {
          read: (v) => v ?? 0
        },
        minimumBalance: {
          read: (v) => v ?? 0
        },
        outstandingBalance: {
          read: (v) => v ?? 0
        },
        principalBalance: {
          read: (v) => v ?? 0
        },
        investmentBalance: {
          read: (v) => v ?? 0
        },
        ledgerBalance: {
          read: (v) => v ?? 0
        },
        originalPrincipal: {
          read: (v) => v ?? 0
        },
        payOffAmount: {
          read: (v) => v ?? 0
        },
        accruedInterest: {
          read: (v) => v ?? 0
        },
        availableBalance: {
          read: (v) => v ?? 0
        }
      }
    },
    Account: {
      fields: {
        creditInterest: {
          read: (v) => v ?? {
            rate: 0,
            termsUnit: null,
            terms: null,
            perDiem: null,
            frequency: null,
            interestRateType: null
          }
        },
        loanInterest: {
          read: (v) => v ?? {
            rate: 0,
            termsUnit: null,
            terms: null,
            perDiem: null,
            frequency: null,
            interestRateType: null
          }
        },
        status: {
          read: (v) => v ?? null
        },
        title: {
          read: (v) => v ?? null
        },
        dateClosed: {
          read: (v) => v ?? null
        }
      }
    },
    // User-related
    User: {
      fields: {
        allowedActions: {
          read: (v) => v ?? []
        },
        externalIDPReference: {
          read: (v) => v ?? null
        },
        externalWorkflowId: {
          read: (v) => v ?? null
        },
        externalReference: {
          read: (v) => v ?? null
        },
        username: {
          read: (v) => v ?? null
        },
        lastInviteSentAt: {
          read: (v) => v ?? null
        }
      }
    },
    Entities: {
      fields: {
        allowedActions: {
          read: (v) => v ?? []
        },
        addresses: {
          read: (v) => v ?? []
        },
        contactPoints: {
          read: (v) => v ?? []
        }
      }
    },
    // Address collections and items
    Addresses: {
      fields: {
        name: {
          read: (v) => v ?? null
        },
        line2: {
          read: (v) => v ?? null
        },
        line3: {
          read: (v) => v ?? null
        }
      }
    },
    Address: {
      fields: {
        line2: {
          read: (v) => v ?? null
        },
        line3: {
          read: (v) => v ?? null
        }
      }
    },
    // Lists with cursors
    StatementList: {
      fields: {
        nextCursor: {
          read: (v) => v ?? null
        }
      }
    },
    ExchangeTransactionsList: {
      fields: {
        nextCursor: {
          read: (v) => v ?? null
        }
      }
    },
    EntitlementsGroupList: {
      fields: {
        nextCursor: {
          read: (v) => v ?? null
        }
      }
    },
    // Entitlements
    EntitlementsGroup: {
      fields: {
        externalParentId: {
          read: (v) => v ?? null
        }
      }
    },
    // External accounts
    ExchangeAccount: {
      fields: {
        readOnly: {
          read: (v) => v ?? null
        },
        externalAccountCategory: {
          read: (v) => v ?? null
        },
        externalAccountType: {
          read: (v) => v ?? null
        },
        title: {
          read: (v) => v ?? null
        },
        balances: {
          read: (v) => v ?? null
        },
        product: {
          read: (v) => v ?? null
        },
        routingNumbers: {
          read: (v) => v ?? null
        }
      }
    },
    // Notifications
    NotificationList: {
      fields: {
        nextCursor: {
          read: (v) => v ?? null
        }
      }
    },
    Notification: {
      fields: {
        readDateTime: {
          read: (v) => v ?? null
        }
      }
    },
    // Transactions
    Transaction: {
      fields: {
        executedCurrencyCode: {
          read: (v) => v ?? null
        },
        memo: {
          read: (v) => v ?? null
        },
        mainCategory: {
          read: (v) => v ?? null
        },
        runningBalance: {
          read: (v) => v ?? null
        },
        latitude: {
          read: (v) => v ?? null
        },
        longitude: {
          read: (v) => v ?? null
        }
      }
    },
    // Interest/Credit info
    InterestInformation: {
      fields: {
        interestRateType: {
          read: (v) => v ?? null
        },
        perDiem: {
          read: (v) => v ?? null
        },
        frequency: {
          read: (v) => v ?? null
        },
        terms: {
          read: (v) => v ?? null
        },
        termsUnit: {
          read: (v) => v ?? null
        },
        rate: {
          read: (v) => v ?? null
        }
      }
    },
    CreditInformation: {
      fields: {
        interestPaidYTD: {
          read: (v) => v ?? null
        },
        interestEarnedCM: {
          read: (v) => v ?? null
        }
      }
    },
    // Contact points
    ContactPoints: {
      fields: {
        id: {
          read: (v) => v ?? null
        },
        prefix: {
          read: (v) => v ?? null
        },
        suffix: {
          read: (v) => v ?? null
        },
        mfaEnabled: {
          read: (v) => v ?? null
        }
      }
    },
    // Paged lists
    UserList: {
      fields: {
        totalItems: {
          read: (v) => v ?? null
        },
        nextCursor: {
          read: (v) => v ?? null
        }
      }
    },
    TimeseriesList: {
      fields: {
        timeseries: {
          read: (v) => v ?? null
        }
      }
    },
    TransactionList: {
      fields: {
        nextCursor: {
          read: (v) => v ?? null
        }
      }
    },
    // Cards
    Card: {
      fields: {
        closeDate: {
          read: (v) => v ?? null
        },
        cardLimit: {
          read: (v) => v ?? null
        }
      }
    },
    // Mutations (defaults)
    Mutation: {
      fields: {
        executePayment: {
          read: (v) => v ?? null
        },
        markReadUserNotifications: {
          read: (v) => v ?? null
        }
      }
    },
    // Messaging
    ThreadList: {
      fields: {
        nextCursor: {
          read: (v) => v ?? null
        }
      }
    },
    Message: {
      fields: {
        receiverLastName: {
          read: (v) => v ?? null
        },
        sentAt: {
          read: (v) => v ?? null
        },
        receiverFirstName: {
          read: (v) => v ?? null
        },
        receiverExternalUserId: {
          read: (v) => v ?? null
        },
        assignedToLastName: {
          read: (v) => v ?? null
        },
        senderExternalUserId: {
          read: (v) => v ?? null
        }
      }
    },
    Thread: {
      fields: {
        receiverLastName: {
          read: (v) => v ?? null
        },
        assignedToLastName: {
          read: (v) => v ?? null
        },
        assignedToFirstName: {
          read: (v) => v ?? null
        },
        assignedToExternalUserId: {
          read: (v) => v ?? null
        },
        status: {
          read: (v) => v ?? null
        }
      }
    },
    // Employees / search results
    UserEmployee: {
      fields: {
        name: {
          read: (v) => v ?? []
        }
      }
    },
    SearchResult: {
      fields: {
        account: {
          read: (v) => v ?? []
        },
        entity: {
          read: (v) => v ?? []
        }
      }
    }
  };
}
function createErrorLink(hook) {
  return onError(({
    graphQLErrors,
    networkError,
    operation
  }) => {
    if (hook) {
      hook({
        graphQLErrors,
        networkError,
        operationName: operation?.operationName
      });
    }
  });
}
function buildApolloClientOptions(args) {
  const httpLink = inject(HttpLink);
  const authProvider = inject(AUTH_TOKEN_PROVIDER, {
    optional: true
  });
  const extraHeadersProvider = inject(EXTRA_HEADERS_PROVIDER, {
    optional: true
  });
  const correlationIdFn = inject(CORRELATION_ID_FN, {
    optional: true
  });
  const customPolicies = inject(GRAPHQL_CACHE_TYPE_POLICIES, {
    optional: true
  });
  const errorLink = createErrorLink(args.errorHook);
  const correlation = () => correlationIdFn ? correlationIdFn() : globalThis.crypto?.randomUUID?.() ?? "corr-" + Math.random().toString(36).slice(2);
  const authLink = setContext((_, prevCtx) => __async(null, null, function* () {
    const headers = __spreadValues({}, prevCtx?.["headers"] ?? {});
    const token = (yield authProvider?.getAuthToken?.()) ?? null;
    if (token) headers["Authorization"] = `Bearer ${token}`;
    headers["X-Correlation-ID"] = correlation();
    if (extraHeadersProvider) {
      const extra = yield extraHeadersProvider();
      if (extra && typeof extra === "object") {
        for (const [k, v] of Object.entries(extra)) headers[k] = v;
      }
    }
    try {
      const idpSession = sessionStorage.getItem("transmit");
      if (idpSession) {
        const xsid = sessionStorage.getItem("opaque_sid") || "";
        const xId = sessionStorage.getItem("id_token") || "";
        if (xId) headers["x-id-token"] = xId;
        if (xsid) headers["x-session-id"] = xsid;
      }
    } catch {
    }
    return {
      headers
    };
  }));
  const http = httpLink.create({
    uri: args.httpUri,
    withCredentials: args.withCredentials ?? true
  });
  const extras = Array.isArray(args.extraLinks) ? args.extraLinks : [];
  let link = ApolloLink.from([errorLink, ...extras, authLink, http]);
  if (args.wsUri) {
    const wsLink = new GraphQLWsLink(createClient({
      url: args.wsUri,
      connectionParams: () => __async(null, null, function* () {
        const token = (yield authProvider?.getAuthToken?.()) ?? null;
        return token ? {
          Authorization: `Bearer ${token}`
        } : {};
      })
    }));
    link = split(({
      query
    }) => {
      const d = getMainDefinition(query);
      return d.kind === "OperationDefinition" && d.operation === "subscription";
    }, wsLink, link);
  }
  const typePolicies = __spreadValues(__spreadValues(__spreadValues({}, getDefaultTypePolicies()), customPolicies ?? {}), args.typePolicies ?? {});
  const cache = new InMemoryCache({
    typePolicies
  });
  const defaultOptions = {
    watchQuery: {
      fetchPolicy: "network-only"
    },
    query: {
      fetchPolicy: "network-only"
    },
    mutate: {
      fetchPolicy: "network-only"
    }
  };
  return {
    link,
    cache,
    defaultOptions
  };
}
function provideTrexisGraphqlClients(endpointsOrFactory, opts) {
  const __g = globalThis;
  __g.__TXB_GRAPHQL_SDK_LOADED = (__g.__TXB_GRAPHQL_SDK_LOADED ?? 0) + 1;
  console.log("[GQL-SDK] provideTrexisGraphqlClients init count=", __g.__TXB_GRAPHQL_SDK_LOADED);
  const userOptions = () => {
    const endpoints2 = typeof endpointsOrFactory === "function" ? endpointsOrFactory() : endpointsOrFactory;
    return buildApolloClientOptions({
      httpUri: endpoints2.userHttp,
      wsUri: endpoints2.userWs,
      withCredentials: opts?.withCredentials ?? true
    });
  };
  const employeeOptions = () => {
    const endpoints2 = typeof endpointsOrFactory === "function" ? endpointsOrFactory() : endpointsOrFactory;
    return endpoints2.employeeHttp ? buildApolloClientOptions({
      httpUri: endpoints2.employeeHttp,
      wsUri: endpoints2.employeeWs,
      withCredentials: opts?.withCredentials ?? true
    }) : null;
  };
  const providers = [
    // Register default Apollo options
    {
      provide: APOLLO_OPTIONS,
      useFactory: userOptions
    },
    // Ensure Apollo service is registered (standalone DI)
    provideApollo(userOptions)
  ];
  const endpoints = typeof endpointsOrFactory === "function" ? null : endpointsOrFactory;
  if (!endpoints || endpoints.employeeHttp) {
    providers.push({
      provide: APOLLO_NAMED_OPTIONS,
      useFactory: () => {
        const opts2 = employeeOptions();
        return opts2 ? {
          employee: opts2
        } : {};
      }
    });
  }
  return providers;
}
var AccountCategory$1;
(function(AccountCategory2) {
  AccountCategory2["Business"] = "BUSINESS";
  AccountCategory2["Personal"] = "PERSONAL";
})(AccountCategory$1 || (AccountCategory$1 = {}));
var AccountType$1;
(function(AccountType2) {
  AccountType2["Checking"] = "CHECKING";
  AccountType2["Loan"] = "LOAN";
  AccountType2["Savings"] = "SAVINGS";
})(AccountType$1 || (AccountType$1 = {}));
var ApplicationStatus$1;
(function(ApplicationStatus2) {
  ApplicationStatus2["Complete"] = "COMPLETE";
  ApplicationStatus2["InProgress"] = "IN_PROGRESS";
  ApplicationStatus2["Pending"] = "PENDING";
})(ApplicationStatus$1 || (ApplicationStatus$1 = {}));
var CacheStatusEnum$1;
(function(CacheStatusEnum2) {
  CacheStatusEnum2["CoreDirect"] = "CORE_DIRECT";
  CacheStatusEnum2["HubAware"] = "HUB_AWARE";
})(CacheStatusEnum$1 || (CacheStatusEnum$1 = {}));
var CardAction$1;
(function(CardAction2) {
  CardAction2["Activate"] = "ACTIVATE";
  CardAction2["Limits"] = "LIMITS";
  CardAction2["Lock"] = "LOCK";
  CardAction2["Pinrequest"] = "PINREQUEST";
  CardAction2["Pinreset"] = "PINRESET";
  CardAction2["Replace"] = "REPLACE";
  CardAction2["Unlock"] = "UNLOCK";
})(CardAction$1 || (CardAction$1 = {}));
var CardLimitType$1;
(function(CardLimitType2) {
  CardLimitType2["AtmUsage"] = "ATM_USAGE";
  CardLimitType2["InStorePurchase"] = "IN_STORE_PURCHASE";
  CardLimitType2["OnlinePurchase"] = "ONLINE_PURCHASE";
})(CardLimitType$1 || (CardLimitType$1 = {}));
var CardStatus$1;
(function(CardStatus2) {
  CardStatus2["Active"] = "ACTIVE";
  CardStatus2["Blocked"] = "BLOCKED";
  CardStatus2["Cancelled"] = "CANCELLED";
  CardStatus2["Expired"] = "EXPIRED";
  CardStatus2["Locked"] = "LOCKED";
  CardStatus2["Pending"] = "PENDING";
})(CardStatus$1 || (CardStatus$1 = {}));
var CardType$1;
(function(CardType2) {
  CardType2["Atm"] = "ATM";
  CardType2["Credit"] = "CREDIT";
  CardType2["Debit"] = "DEBIT";
  CardType2["Deposit"] = "DEPOSIT";
  CardType2["Loyalty"] = "LOYALTY";
  CardType2["Virtual"] = "VIRTUAL";
})(CardType$1 || (CardType$1 = {}));
var Channel$1;
(function(Channel2) {
  Channel2["Both"] = "BOTH";
  Channel2["Mobile"] = "MOBILE";
  Channel2["Web"] = "WEB";
})(Channel$1 || (Channel$1 = {}));
var ContactTypeEnum$1;
(function(ContactTypeEnum2) {
  ContactTypeEnum2["Email"] = "EMAIL";
  ContactTypeEnum2["Sms"] = "SMS";
  ContactTypeEnum2["Voice"] = "VOICE";
})(ContactTypeEnum$1 || (ContactTypeEnum$1 = {}));
var CoreStatusEnum$1;
(function(CoreStatusEnum2) {
  CoreStatusEnum2["Offline"] = "OFFLINE";
  CoreStatusEnum2["Online"] = "ONLINE";
  CoreStatusEnum2["Partial"] = "PARTIAL";
})(CoreStatusEnum$1 || (CoreStatusEnum$1 = {}));
var DeviceStatus$1;
(function(DeviceStatus2) {
  DeviceStatus2["Active"] = "ACTIVE";
  DeviceStatus2["Suspended"] = "SUSPENDED";
})(DeviceStatus$1 || (DeviceStatus$1 = {}));
var EntitlementCategory$1;
(function(EntitlementCategory2) {
  EntitlementCategory2["Administration"] = "ADMINISTRATION";
  EntitlementCategory2["Communication"] = "COMMUNICATION";
  EntitlementCategory2["Dashboard"] = "DASHBOARD";
  EntitlementCategory2["MoneyMovement"] = "MONEY_MOVEMENT";
  EntitlementCategory2["Notification"] = "NOTIFICATION";
  EntitlementCategory2["Overview"] = "OVERVIEW";
  EntitlementCategory2["Reporting"] = "REPORTING";
  EntitlementCategory2["Security"] = "SECURITY";
  EntitlementCategory2["SelfService"] = "SELF_SERVICE";
})(EntitlementCategory$1 || (EntitlementCategory$1 = {}));
var EntityType$1;
(function(EntityType2) {
  EntityType2["Business"] = "BUSINESS";
  EntityType2["Individual"] = "INDIVIDUAL";
  EntityType2["Person"] = "PERSON";
  EntityType2["System"] = "SYSTEM";
})(EntityType$1 || (EntityType$1 = {}));
var ExchangeType$1;
(function(ExchangeType2) {
  ExchangeType2["A2A"] = "A2A";
  ExchangeType2["Ach"] = "ACH";
  ExchangeType2["Acss"] = "ACSS";
  ExchangeType2["Billpay"] = "BILLPAY";
  ExchangeType2["Check"] = "CHECK";
  ExchangeType2["Chips"] = "CHIPS";
  ExchangeType2["Deposit"] = "DEPOSIT";
  ExchangeType2["Lvts"] = "LVTS";
  ExchangeType2["M2M"] = "M2M";
  ExchangeType2["P2P"] = "P2P";
  ExchangeType2["Quick"] = "QUICK";
  ExchangeType2["RealTime"] = "REAL_TIME";
  ExchangeType2["Reward"] = "REWARD";
  ExchangeType2["Wire"] = "WIRE";
})(ExchangeType$1 || (ExchangeType$1 = {}));
var Facet$1;
(function(Facet2) {
  Facet2["Account"] = "ACCOUNT";
  Facet2["Balance"] = "BALANCE";
  Facet2["Bank"] = "BANK";
  Facet2["Card"] = "CARD";
  Facet2["Document"] = "DOCUMENT";
  Facet2["Entity"] = "ENTITY";
  Facet2["Entityprofile"] = "ENTITYPROFILE";
  Facet2["Exchange"] = "EXCHANGE";
  Facet2["File"] = "FILE";
  Facet2["Identity"] = "IDENTITY";
  Facet2["Product"] = "PRODUCT";
  Facet2["Statement"] = "STATEMENT";
  Facet2["Transaction"] = "TRANSACTION";
})(Facet$1 || (Facet$1 = {}));
var ItemType$1;
(function(ItemType2) {
  ItemType2["Account"] = "ACCOUNT";
  ItemType2["Entitlement"] = "ENTITLEMENT";
  ItemType2["EntitlementGroup"] = "ENTITLEMENT_GROUP";
  ItemType2["Entity"] = "ENTITY";
  ItemType2["FunctionDefinition"] = "FUNCTION_DEFINITION";
  ItemType2["FunctionGroup"] = "FUNCTION_GROUP";
  ItemType2["PermissionProfile"] = "PERMISSION_PROFILE";
  ItemType2["RuleSet"] = "RULE_SET";
  ItemType2["Tenant"] = "TENANT";
  ItemType2["Undefined"] = "UNDEFINED";
  ItemType2["User"] = "USER";
})(ItemType$1 || (ItemType$1 = {}));
var LimitFrequency$1;
(function(LimitFrequency2) {
  LimitFrequency2["Daily"] = "DAILY";
  LimitFrequency2["Monthly"] = "MONTHLY";
  LimitFrequency2["Yearly"] = "YEARLY";
})(LimitFrequency$1 || (LimitFrequency$1 = {}));
var Location$1;
(function(Location2) {
  Location2["External"] = "EXTERNAL";
  Location2["Internal"] = "INTERNAL";
})(Location$1 || (Location$1 = {}));
var MessageThreadStatus$1;
(function(MessageThreadStatus2) {
  MessageThreadStatus2["Active"] = "ACTIVE";
  MessageThreadStatus2["NotStarted"] = "NOT_STARTED";
  MessageThreadStatus2["Resolved"] = "RESOLVED";
})(MessageThreadStatus$1 || (MessageThreadStatus$1 = {}));
var Network$1;
(function(Network2) {
  Network2["Mastercard"] = "MASTERCARD";
  Network2["Visa"] = "VISA";
})(Network$1 || (Network$1 = {}));
var OperatorEnum$1;
(function(OperatorEnum2) {
  OperatorEnum2["EndsWith"] = "ENDS_WITH";
  OperatorEnum2["Equal"] = "EQUAL";
  OperatorEnum2["Greater"] = "GREATER";
  OperatorEnum2["In"] = "IN";
  OperatorEnum2["Less"] = "LESS";
  OperatorEnum2["Like"] = "LIKE";
  OperatorEnum2["NotEqual"] = "NOT_EQUAL";
  OperatorEnum2["NotIn"] = "NOT_IN";
  OperatorEnum2["NotLike"] = "NOT_LIKE";
  OperatorEnum2["StartsWith"] = "STARTS_WITH";
})(OperatorEnum$1 || (OperatorEnum$1 = {}));
var PaymentType$1;
(function(PaymentType2) {
  PaymentType2["AchTransfer"] = "ACH_TRANSFER";
  PaymentType2["BillPay"] = "BILL_PAY";
  PaymentType2["InternalTransfer"] = "INTERNAL_TRANSFER";
})(PaymentType$1 || (PaymentType$1 = {}));
var PermissionEnum$1;
(function(PermissionEnum2) {
  PermissionEnum2["Admin"] = "ADMIN";
  PermissionEnum2["Approve"] = "APPROVE";
  PermissionEnum2["Create"] = "CREATE";
  PermissionEnum2["Delete"] = "DELETE";
  PermissionEnum2["List"] = "LIST";
  PermissionEnum2["Lock"] = "LOCK";
  PermissionEnum2["None"] = "NONE";
  PermissionEnum2["Read"] = "READ";
  PermissionEnum2["Reject"] = "REJECT";
  PermissionEnum2["Reset"] = "RESET";
  PermissionEnum2["Transact"] = "TRANSACT";
  PermissionEnum2["Unlock"] = "UNLOCK";
  PermissionEnum2["Update"] = "UPDATE";
})(PermissionEnum$1 || (PermissionEnum$1 = {}));
var PermissionProfileType$1;
(function(PermissionProfileType2) {
  PermissionProfileType2["Employee"] = "EMPLOYEE";
  PermissionProfileType2["User"] = "USER";
})(PermissionProfileType$1 || (PermissionProfileType$1 = {}));
var Platform$1;
(function(Platform2) {
  Platform2["Android"] = "ANDROID";
  Platform2["Ios"] = "IOS";
  Platform2["Mobile"] = "MOBILE";
  Platform2["Web"] = "WEB";
})(Platform$1 || (Platform$1 = {}));
var RuleType$1;
(function(RuleType2) {
  RuleType2["Products"] = "PRODUCTS";
  RuleType2["Users"] = "USERS";
})(RuleType$1 || (RuleType$1 = {}));
var Status$1;
(function(Status2) {
  Status2["Approved"] = "APPROVED";
  Status2["Pending"] = "PENDING";
  Status2["Rejected"] = "REJECTED";
})(Status$1 || (Status$1 = {}));
var TransactionDirection$1;
(function(TransactionDirection2) {
  TransactionDirection2["Credit"] = "CREDIT";
  TransactionDirection2["Debit"] = "DEBIT";
})(TransactionDirection$1 || (TransactionDirection$1 = {}));
var TransactionStatus$1;
(function(TransactionStatus2) {
  TransactionStatus2["Hold"] = "HOLD";
  TransactionStatus2["Pending"] = "PENDING";
  TransactionStatus2["Posted"] = "POSTED";
  TransactionStatus2["Rejected"] = "REJECTED";
})(TransactionStatus$1 || (TransactionStatus$1 = {}));
var TypeEnum$1;
(function(TypeEnum2) {
  TypeEnum2["Business"] = "BUSINESS";
  TypeEnum2["Individual"] = "INDIVIDUAL";
  TypeEnum2["Person"] = "PERSON";
  TypeEnum2["System"] = "SYSTEM";
})(TypeEnum$1 || (TypeEnum$1 = {}));
var UserRole$1;
(function(UserRole2) {
  UserRole2["Employee"] = "EMPLOYEE";
  UserRole2["Undefined"] = "UNDEFINED";
  UserRole2["User"] = "USER";
})(UserRole$1 || (UserRole$1 = {}));
var UserStatus$1;
(function(UserStatus2) {
  UserStatus2["Lock"] = "LOCK";
  UserStatus2["Unlock"] = "UNLOCK";
})(UserStatus$1 || (UserStatus$1 = {}));
var UserType$1;
(function(UserType2) {
  UserType2["Authorized"] = "AUTHORIZED";
  UserType2["BankAdmin"] = "BANK_ADMIN";
  UserType2["EntityAdmin"] = "ENTITY_ADMIN";
  UserType2["PlatformAdmin"] = "PLATFORM_ADMIN";
  UserType2["TenantAdmin"] = "TENANT_ADMIN";
})(UserType$1 || (UserType$1 = {}));
var ViewPort$1;
(function(ViewPort2) {
  ViewPort2["Large"] = "LARGE";
  ViewPort2["Medium"] = "MEDIUM";
  ViewPort2["Small"] = "SMALL";
  ViewPort2["XLarge"] = "X_LARGE";
  ViewPort2["XSmall"] = "X_SMALL";
})(ViewPort$1 || (ViewPort$1 = {}));
var WorkspaceType$1;
(function(WorkspaceType2) {
  WorkspaceType2["Business"] = "BUSINESS";
  WorkspaceType2["Combine"] = "COMBINE";
  WorkspaceType2["Employee"] = "EMPLOYEE";
  WorkspaceType2["Retail"] = "RETAIL";
})(WorkspaceType$1 || (WorkspaceType$1 = {}));
var ItemTypeEnum$1;
(function(ItemTypeEnum2) {
  ItemTypeEnum2["Account"] = "ACCOUNT";
  ItemTypeEnum2["Card"] = "CARD";
  ItemTypeEnum2["Document"] = "DOCUMENT";
  ItemTypeEnum2["Exchange"] = "EXCHANGE";
  ItemTypeEnum2["Message"] = "MESSAGE";
  ItemTypeEnum2["Transaction"] = "TRANSACTION";
  ItemTypeEnum2["User"] = "USER";
})(ItemTypeEnum$1 || (ItemTypeEnum$1 = {}));
(function(TypeEnum2) {
  TypeEnum2["Debug"] = "DEBUG";
  TypeEnum2["Error"] = "ERROR";
  TypeEnum2["Info"] = "INFO";
  TypeEnum2["Success"] = "SUCCESS";
  TypeEnum2["Warning"] = "WARNING";
})(TypeEnum$1 || (TypeEnum$1 = {}));
var AcceptUserPendingTermsDocument = gql`
    mutation acceptUserPendingTerms($termIds: [String!]!) {
  acceptMyTerms(termIds: $termIds)
}
    `;
var AcceptUserPendingTermsGQL = class _AcceptUserPendingTermsGQL extends Apollo.Mutation {
  document = AcceptUserPendingTermsDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function AcceptUserPendingTermsGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AcceptUserPendingTermsGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _AcceptUserPendingTermsGQL,
    factory: _AcceptUserPendingTermsGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(AcceptUserPendingTermsGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var AddTenantUserEntitiesDocument = gql`
    mutation addTenantUserEntities($tenantId: String, $workspaceID: ID!, $userId: String, $user: CreateEntityRequest) {
  addTenantUserEntities(
    tenantId: $tenantId
    workspaceID: $workspaceID
    userId: $userId
    user: $user
  ) {
    username
    externalId
    firstName
    lastName
    idpStatus
    userType
  }
}
    `;
var AddTenantUserEntitiesGQL = class _AddTenantUserEntitiesGQL extends Apollo.Mutation {
  document = AddTenantUserEntitiesDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function AddTenantUserEntitiesGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AddTenantUserEntitiesGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _AddTenantUserEntitiesGQL,
    factory: _AddTenantUserEntitiesGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(AddTenantUserEntitiesGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var CreateTenantUserDocument = gql`
    mutation createTenantUser($workspaceID: ID!, $user: CreateUserRequest, $tenantId: String) {
  createTenantUser(workspaceID: $workspaceID, tenantId: $tenantId, user: $user) {
    username
    externalId
    firstName
    lastName
    userType
    idpStatus
  }
}
    `;
var CreateTenantUserGQL = class _CreateTenantUserGQL extends Apollo.Mutation {
  document = CreateTenantUserDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function CreateTenantUserGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CreateTenantUserGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _CreateTenantUserGQL,
    factory: _CreateTenantUserGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(CreateTenantUserGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var CreateTenantUserActionConfigurationDocument = gql`
    mutation createTenantUserActionConfiguration($actionTypeId: String, $target: String, $amount: String, $notifications: [String]) {
  createTenantUserActionConfiguration(
    userActionRequest: {actionTypeId: $actionTypeId, target: $target, input: $amount, notifications: $notifications}
  )
}
    `;
var CreateTenantUserActionConfigurationGQL = class _CreateTenantUserActionConfigurationGQL extends Apollo.Mutation {
  document = CreateTenantUserActionConfigurationDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function CreateTenantUserActionConfigurationGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CreateTenantUserActionConfigurationGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _CreateTenantUserActionConfigurationGQL,
    factory: _CreateTenantUserActionConfigurationGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(CreateTenantUserActionConfigurationGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var CreateTenantUserMessageDocument = gql`
    mutation createTenantUserMessage($message: MessageInput!) {
  createTenantUserMessage(message: $message)
}
    `;
var CreateTenantUserMessageGQL = class _CreateTenantUserMessageGQL extends Apollo.Mutation {
  document = CreateTenantUserMessageDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function CreateTenantUserMessageGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CreateTenantUserMessageGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _CreateTenantUserMessageGQL,
    factory: _CreateTenantUserMessageGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(CreateTenantUserMessageGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var DeauthorizeUserDocument = gql`
    mutation deauthorizeUser($externalTenantId: String!, $externalUserId: String!, $workspaceID: ID!) {
  deauthorizeUser(
    externalTenantId: $externalTenantId
    workspaceID: $workspaceID
    externalUserId: $externalUserId
  )
}
    `;
var DeauthorizeUserGQL = class _DeauthorizeUserGQL extends Apollo.Mutation {
  document = DeauthorizeUserDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function DeauthorizeUserGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DeauthorizeUserGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _DeauthorizeUserGQL,
    factory: _DeauthorizeUserGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(DeauthorizeUserGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var DeleteTenantUserExchangeDocument = gql`
    mutation deleteTenantUserExchange($externalExchangeId: ID!) {
  deleteTenantUserExchange(externalExchangeId: $externalExchangeId) {
    exchangeTransactionId
  }
}
    `;
var DeleteTenantUserExchangeGQL = class _DeleteTenantUserExchangeGQL extends Apollo.Mutation {
  document = DeleteTenantUserExchangeDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function DeleteTenantUserExchangeGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DeleteTenantUserExchangeGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _DeleteTenantUserExchangeGQL,
    factory: _DeleteTenantUserExchangeGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(DeleteTenantUserExchangeGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var DeleteTenantUserMessageDocument = gql`
    mutation deleteTenantUserMessage($messageId: ID!) {
  deleteTenantUserMessage(messageId: $messageId)
}
    `;
var DeleteTenantUserMessageGQL = class _DeleteTenantUserMessageGQL extends Apollo.Mutation {
  document = DeleteTenantUserMessageDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function DeleteTenantUserMessageGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DeleteTenantUserMessageGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _DeleteTenantUserMessageGQL,
    factory: _DeleteTenantUserMessageGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(DeleteTenantUserMessageGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var SignPaymentDocument = gql`
    mutation SignPayment($fromAccount: String!, $executionDate: String!, $paymentType: PaymentType!, $amount: String!, $currencyCode: String!, $toAccount: String, $accountType: AccountType, $accountCategory: AccountCategory, $firstName: String, $lastName: String, $businessName: String, $routingNumber: String, $accountNumber: String, $memo: String) {
  signPayment(
    payment: {fromAccount: $fromAccount, executionDate: $executionDate, paymentType: $paymentType, memo: $memo, transferTransactionInformation: {toAccount: $toAccount, firstName: $firstName, lastName: $lastName, businessName: $businessName, routingNumber: $routingNumber, accountNumber: $accountNumber, accountType: $accountType, accountCategory: $accountCategory, instructedAmount: {amount: $amount, currencyCode: $currencyCode}}}
  ) {
    digitalSignature
    idempotencyKey
    consentDetails {
      consentRequired
      disclosureVersion
      disclosureContent
    }
  }
}
    `;
var SignPaymentGQL = class _SignPaymentGQL extends Apollo.Mutation {
  document = SignPaymentDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function SignPaymentGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SignPaymentGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _SignPaymentGQL,
    factory: _SignPaymentGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(SignPaymentGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var ExecutePaymentDocument = gql`
    mutation ExecutePayment($digitalSignature: String!, $idempotencyKey: String!, $fromAccount: String!, $executionDate: String!, $paymentType: PaymentType!, $amount: String!, $currencyCode: String!, $toAccount: String, $accountType: AccountType, $accountCategory: AccountCategory, $firstName: String, $lastName: String, $businessName: String, $routingNumber: String, $accountNumber: String, $memo: String) {
  executePayment(
    payment: {digitalSignature: $digitalSignature, idempotencyKey: $idempotencyKey, fromAccount: $fromAccount, executionDate: $executionDate, paymentType: $paymentType, memo: $memo, transferTransactionInformation: {toAccount: $toAccount, firstName: $firstName, lastName: $lastName, businessName: $businessName, routingNumber: $routingNumber, accountNumber: $accountNumber, accountType: $accountType, accountCategory: $accountCategory, instructedAmount: {amount: $amount, currencyCode: $currencyCode}}}
  ) {
    exchangeTransactionId
  }
}
    `;
var ExecutePaymentGQL = class _ExecutePaymentGQL extends Apollo.Mutation {
  document = ExecutePaymentDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function ExecutePaymentGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ExecutePaymentGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _ExecutePaymentGQL,
    factory: _ExecutePaymentGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(ExecutePaymentGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var FeatureFlagChangedDocument = gql`
    subscription featureFlagChanged {
  featureFlagChanged {
    externalId
    featureFlagName
    enabled
  }
}
    `;
var FeatureFlagChangedGQL = class _FeatureFlagChangedGQL extends Apollo.Subscription {
  document = FeatureFlagChangedDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function FeatureFlagChangedGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FeatureFlagChangedGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _FeatureFlagChangedGQL,
    factory: _FeatureFlagChangedGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(FeatureFlagChangedGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetAchBlackoutDatesAndTimeDocument = gql`
    query getACHBlackoutDatesAndTime($includeHistorical: Boolean!) {
  getACHBlackoutDatesAndTime(includeHistorical: $includeHistorical) {
    achCutOffTime {
      timezone
      disabledFromTime
    }
    disabledDates
  }
}
    `;
var GetAchBlackoutDatesAndTimeGQL = class _GetAchBlackoutDatesAndTimeGQL extends Apollo.Query {
  document = GetAchBlackoutDatesAndTimeDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetAchBlackoutDatesAndTimeGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetAchBlackoutDatesAndTimeGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetAchBlackoutDatesAndTimeGQL,
    factory: _GetAchBlackoutDatesAndTimeGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetAchBlackoutDatesAndTimeGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetAccountCardsDocument = gql`
    query getAccountCards($accountId: ID!) {
  getAccountCards(accountId: $accountId) {
    type
    id
    subtype
    name
    number
    startDate
    expiryDate
    closeDate
    holderName
    network
    status
    currencyCode
    attributes {
      name
      value
    }
    cardLimit {
      id
      channel
      frequency
      amount
      maxAmount
      minAmount
      type
    }
    accounts {
      id
    }
  }
}
    `;
var GetAccountCardsGQL = class _GetAccountCardsGQL extends Apollo.Query {
  document = GetAccountCardsDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetAccountCardsGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetAccountCardsGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetAccountCardsGQL,
    factory: _GetAccountCardsGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetAccountCardsGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetAccountDetailsDocument = gql`
    query getAccountDetails($workspaceID: ID!, $accountID: ID!) {
  getAccountDetails(workspaceID: $workspaceID, accountID: $accountID) {
    id
    name
    type
    number
    dateOpened
    dateClosed
    source
    status
    creditInformation {
      interestPaidYTD
      interestEarnedCM
    }
    balances {
      availableBalance
      currentBalance
      cashBalance
      minimumBalance
      outstandingBalance
      principalBalance
      accruedInterest
      investmentBalance
      payOffAmount
      ledgerBalance
      originalPrincipal
    }
    product {
      id
      number
      type
      typeName
      subType
      subTypeName
    }
    creditInterest {
      rate
      termsUnit
      terms
      perDiem
      frequency
      interestRateType
    }
    loanInterest {
      rate
      termsUnit
      terms
      perDiem
      frequency
      interestRateType
    }
    routingnumbers {
      number
      type
    }
    dateClosed
  }
}
    `;
var GetAccountDetailsGQL = class _GetAccountDetailsGQL extends Apollo.Query {
  document = GetAccountDetailsDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetAccountDetailsGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetAccountDetailsGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetAccountDetailsGQL,
    factory: _GetAccountDetailsGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetAccountDetailsGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetAccountNumberUnmaskDocument = gql`
    query getAccountNumberUnmask($workspaceID: ID!, $accountID: ID!, $masked: Boolean) {
  getAccountDetails(
    workspaceID: $workspaceID
    accountID: $accountID
    masked: $masked
  ) {
    id
    number
  }
}
    `;
var GetAccountNumberUnmaskGQL = class _GetAccountNumberUnmaskGQL extends Apollo.Query {
  document = GetAccountNumberUnmaskDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetAccountNumberUnmaskGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetAccountNumberUnmaskGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetAccountNumberUnmaskGQL,
    factory: _GetAccountNumberUnmaskGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetAccountNumberUnmaskGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetAccountTransactionDocument = gql`
    query getAccountTransaction($accountID: ID!, $transactionID: ID!) {
  getAccountTransaction(accountID: $accountID, transactionID: $transactionID) {
    id
    accountId
    status
    description
    executedAmount
    runningBalance
    executedCurrencyCode
    direction
    iconReference
    createdDate
    postedDate
    executedDate
    memo
    mainCategory
  }
}
    `;
var GetAccountTransactionGQL = class _GetAccountTransactionGQL extends Apollo.Query {
  document = GetAccountTransactionDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetAccountTransactionGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetAccountTransactionGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetAccountTransactionGQL,
    factory: _GetAccountTransactionGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetAccountTransactionGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var ListAccountsDocument = gql`
    query listAccounts($workspaceID: ID!, $fieldId: Boolean = false, $fieldTitle: Boolean = true, $fieldName: Boolean = false, $fieldType: Boolean = false, $fieldNumber: Boolean = false, $fieldDateOpened: Boolean = false, $fieldDateClosed: Boolean = false, $fieldSource: Boolean = false, $fieldStatus: Boolean = false, $fieldInterestPaidYTD: Boolean = false, $fieldInterestEarnedCM: Boolean = false, $fieldAvailableBalance: Boolean = false, $fieldCurrentBalance: Boolean = false, $fieldCashBalance: Boolean = false, $fieldMinimumBalance: Boolean = false, $fieldOutstandingBalance: Boolean = false, $fieldPrincipalBalance: Boolean = false, $fieldAccruedInterest: Boolean = false, $fieldInvestmentBalance: Boolean = false, $fieldPayOffAmount: Boolean = false, $fieldLedgerBalance: Boolean = false, $fieldOriginalPrincipal: Boolean = false, $fieldProductId: Boolean = false, $fieldProductNumber: Boolean = false, $fieldProductType: Boolean = false, $fieldProductTypeName: Boolean = false, $fieldProductSubType: Boolean = false, $fieldProductSubTypeName: Boolean = false, $fieldCreditInterestRate: Boolean = false, $fieldCreditInterestTermsUnit: Boolean = false, $fieldCreditInterestTerms: Boolean = false, $fieldCreditInterestPerDiem: Boolean = false, $fieldCreditInterestFrequency: Boolean = false, $fieldCreditInterestInterestRateType: Boolean = false, $fieldLoanInterestRate: Boolean = false, $fieldLoanInterestTermsUnit: Boolean = false, $fieldLoanInterestTerms: Boolean = false, $fieldLoanInterestPerDiem: Boolean = false, $fieldLoanInterestFrequency: Boolean = false, $fieldLoanInterestInterestRateType: Boolean = false, $fieldRoutingNumber: Boolean = false, $fieldRoutingType: Boolean = false) {
  listAccounts(workspaceID: $workspaceID) {
    id @include(if: $fieldId)
    title @include(if: $fieldTitle)
    name @include(if: $fieldName)
    type @include(if: $fieldType)
    number @include(if: $fieldNumber)
    dateOpened @include(if: $fieldDateOpened)
    dateClosed @include(if: $fieldDateClosed)
    source @include(if: $fieldSource)
    status @include(if: $fieldStatus)
    creditInformation {
      interestPaidYTD @include(if: $fieldInterestPaidYTD)
      interestEarnedCM @include(if: $fieldInterestEarnedCM)
    }
    balances {
      availableBalance @include(if: $fieldAvailableBalance)
      currentBalance @include(if: $fieldCurrentBalance)
      cashBalance @include(if: $fieldCashBalance)
      minimumBalance @include(if: $fieldMinimumBalance)
      outstandingBalance @include(if: $fieldOutstandingBalance)
      principalBalance @include(if: $fieldPrincipalBalance)
      accruedInterest @include(if: $fieldAccruedInterest)
      investmentBalance @include(if: $fieldInvestmentBalance)
      payOffAmount @include(if: $fieldPayOffAmount)
      ledgerBalance @include(if: $fieldLedgerBalance)
      originalPrincipal @include(if: $fieldOriginalPrincipal)
    }
    product {
      id @include(if: $fieldProductId)
      number @include(if: $fieldProductNumber)
      type @include(if: $fieldProductType)
      typeName @include(if: $fieldProductTypeName)
      subType @include(if: $fieldProductSubType)
      subTypeName @include(if: $fieldProductSubTypeName)
    }
    creditInterest {
      rate @include(if: $fieldCreditInterestRate)
      termsUnit @include(if: $fieldCreditInterestTermsUnit)
      terms @include(if: $fieldCreditInterestTerms)
      perDiem @include(if: $fieldCreditInterestPerDiem)
      frequency @include(if: $fieldCreditInterestFrequency)
      interestRateType @include(if: $fieldCreditInterestInterestRateType)
    }
    loanInterest {
      rate @include(if: $fieldLoanInterestRate)
      termsUnit @include(if: $fieldLoanInterestTermsUnit)
      terms @include(if: $fieldLoanInterestTerms)
      perDiem @include(if: $fieldLoanInterestPerDiem)
      frequency @include(if: $fieldLoanInterestFrequency)
      interestRateType @include(if: $fieldLoanInterestInterestRateType)
    }
    routingnumbers {
      number @include(if: $fieldRoutingNumber)
      type @include(if: $fieldRoutingType)
    }
  }
}
    `;
var ListAccountsGQL = class _ListAccountsGQL extends Apollo.Query {
  document = ListAccountsDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function ListAccountsGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ListAccountsGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _ListAccountsGQL,
    factory: _ListAccountsGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(ListAccountsGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var ListAccountTransactionsDocument = gql`
    query listAccountTransactions($cursor: String, $accountID: ID!, $fieldTotalItems: Boolean = false, $fieldNextCursor: Boolean = false, $fieldId: Boolean = false, $fieldAccountId: Boolean = false, $fieldStatus: Boolean = false, $fieldDescription: Boolean = false, $fieldExecutedAmount: Boolean = false, $fieldRunningBalance: Boolean = false, $fieldExecutedCurrencyCode: Boolean = false, $fieldDirection: Boolean = false, $fieldType: Boolean = false, $fieldIconReference: Boolean = false, $fieldCreatedDate: Boolean = false, $fieldPostedDate: Boolean = false, $fieldExecutedDate: Boolean = false, $fieldMemo: Boolean = false, $fieldMainCategory: Boolean = false) {
  listAccountTransactions(accountID: $accountID, cursor: $cursor) {
    totalItems @include(if: $fieldTotalItems)
    nextCursor @include(if: $fieldNextCursor)
    transactions {
      id @include(if: $fieldId)
      accountId @include(if: $fieldAccountId)
      status @include(if: $fieldStatus)
      description @include(if: $fieldDescription)
      executedAmount @include(if: $fieldExecutedAmount)
      runningBalance @include(if: $fieldRunningBalance)
      executedCurrencyCode @include(if: $fieldExecutedCurrencyCode)
      direction @include(if: $fieldDirection)
      type @include(if: $fieldType)
      iconReference @include(if: $fieldIconReference)
      createdDate @include(if: $fieldCreatedDate)
      postedDate @include(if: $fieldPostedDate)
      executedDate @include(if: $fieldExecutedDate)
      memo @include(if: $fieldMemo)
      mainCategory @include(if: $fieldMainCategory)
    }
  }
}
    `;
var ListAccountTransactionsGQL = class _ListAccountTransactionsGQL extends Apollo.Query {
  document = ListAccountTransactionsDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function ListAccountTransactionsGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ListAccountTransactionsGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _ListAccountTransactionsGQL,
    factory: _ListAccountTransactionsGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(ListAccountTransactionsGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var ListWorkspacesDocument = gql`
    query listWorkspaces {
  listWorkspaces {
    defaultId
    workspaces {
      id
      name
      shortTitle
      workspaceType
    }
  }
}
    `;
var ListWorkspacesGQL = class _ListWorkspacesGQL extends Apollo.Query {
  document = ListWorkspacesDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function ListWorkspacesGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ListWorkspacesGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _ListWorkspacesGQL,
    factory: _ListWorkspacesGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(ListWorkspacesGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var ListAuditMessagesDocument = gql`
    query listAuditMessages($cursor: String, $permission: String, $startDate: String, $endDate: String) {
  listAuditMessages(
    cursor: $cursor
    permission: $permission
    startDate: $startDate
    endDate: $endDate
  ) {
    nextCursor
    messages {
      id
      description
      permission
      messageCategory
      messageStatus
      messageType
      createdDate
      userAgent
      sessionState
      showInFeed
      metaData
    }
    totalItems
  }
}
    `;
var ListAuditMessagesGQL = class _ListAuditMessagesGQL extends Apollo.Query {
  document = ListAuditMessagesDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function ListAuditMessagesGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ListAuditMessagesGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _ListAuditMessagesGQL,
    factory: _ListAuditMessagesGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(ListAuditMessagesGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var ListAuditMessagesSearchDocument = gql`
    query listAuditMessagesSearch($startDateTime: String, $endDateTime: String, $cursor: String, $searchFilters: [searchFilter!]!) {
  listAuditMessagesSearch(
    startDateTime: $startDateTime
    endDateTime: $endDateTime
    cursor: $cursor
    searchFilters: $searchFilters
  ) {
    nextCursor
    messages {
      id
      description
      permission
      messageCategory
      messageStatus
      messageType
      createdDate
      userAgent
      sessionState
      showInFeed
      metaData
    }
    totalItems
  }
}
    `;
var ListAuditMessagesSearchGQL = class _ListAuditMessagesSearchGQL extends Apollo.Query {
  document = ListAuditMessagesSearchDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function ListAuditMessagesSearchGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ListAuditMessagesSearchGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _ListAuditMessagesSearchGQL,
    factory: _ListAuditMessagesSearchGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(ListAuditMessagesSearchGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetTenantUsersDocument = gql`
    query getTenantUsers($workspaceID: ID!) {
  getTenantUsers(workspaceID: $workspaceID) {
    users {
      externalId
      externalReference
      externalWorkflowId
      externalIDPReference
      externalTenantId
      idpStatus
      status
      username
      firstName
      lastName
      email
      emailVerified
      enabled
      userType
      lastInviteSentAt
    }
  }
}
    `;
var GetTenantUsersGQL = class _GetTenantUsersGQL extends Apollo.Query {
  document = GetTenantUsersDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetTenantUsersGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetTenantUsersGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetTenantUsersGQL,
    factory: _GetTenantUsersGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetTenantUsersGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var ListExternalAccountsDocument = gql`
    query listExternalAccounts($workspaceID: ID!, $masked: Boolean, $location: Location!) {
  listAccounts(workspaceID: $workspaceID, masked: $masked, location: $location) {
    id
    name
    type
    number
    dateClosed
    source
    status
    currencyCode
    preferences {
      name
      value
    }
    PaymentNetworks {
      allowTo
      allowFrom
      type
    }
  }
}
    `;
var ListExternalAccountsGQL = class _ListExternalAccountsGQL extends Apollo.Query {
  document = ListExternalAccountsDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function ListExternalAccountsGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ListExternalAccountsGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _ListExternalAccountsGQL,
    factory: _ListExternalAccountsGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(ListExternalAccountsGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var ListNotificationsDocument = gql`
    query listNotifications($cursor: String, $startDate: String, $endDate: String, $isRead: Boolean) {
  listNotifications(
    cursor: $cursor
    startDate: $startDate
    endDate: $endDate
    isRead: $isRead
  ) {
    nextCursor
    totalItems
    notifications {
      id
      title
      message
      sentDateTime
      readDateTime
      notificationType
      itemType
      isRead
      updated {
        itemType
        itemId
      }
    }
  }
}
    `;
var ListNotificationsGQL = class _ListNotificationsGQL extends Apollo.Query {
  document = ListNotificationsDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function ListNotificationsGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ListNotificationsGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _ListNotificationsGQL,
    factory: _ListNotificationsGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(ListNotificationsGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetSsoApplicationDetailsDocument = gql`
    query getSsoApplicationDetails($workspaceID: ID!) {
  getSsoApplicationDetails(
    workspaceID: $workspaceID
    externalApplicationId: "FINICITY"
  ) {
    name
    ssourl
    token
  }
}
    `;
var GetSsoApplicationDetailsGQL = class _GetSsoApplicationDetailsGQL extends Apollo.Query {
  document = GetSsoApplicationDetailsDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetSsoApplicationDetailsGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetSsoApplicationDetailsGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetSsoApplicationDetailsGQL,
    factory: _GetSsoApplicationDetailsGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetSsoApplicationDetailsGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetSystemStatusDocument = gql`
    query getSystemStatus {
  getSystemStatus {
    cacheStatus
    coreStatus
  }
}
    `;
var GetSystemStatusGQL = class _GetSystemStatusGQL extends Apollo.Query {
  document = GetSystemStatusDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetSystemStatusGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetSystemStatusGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetSystemStatusGQL,
    factory: _GetSystemStatusGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetSystemStatusGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetTenantActionTypeConfigurationDocument = gql`
    query getTenantActionTypeConfiguration {
  getTenantActionTypeConfiguration {
    actionTypes {
      id
      name
      actionType
      actionCategory
      supportedNotifications
    }
  }
}
    `;
var GetTenantActionTypeConfigurationGQL = class _GetTenantActionTypeConfigurationGQL extends Apollo.Query {
  document = GetTenantActionTypeConfigurationDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetTenantActionTypeConfigurationGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetTenantActionTypeConfigurationGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetTenantActionTypeConfigurationGQL,
    factory: _GetTenantActionTypeConfigurationGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetTenantActionTypeConfigurationGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetTenantEnrollmentEntitlementsGroupsDocument = gql`
    query getTenantEnrollmentEntitlementsGroups($externalTenantId: String!, $itemType: ItemType) {
  getTenantEnrollmentEntitlementsGroups(
    externalTenantId: $externalTenantId
    itemType: $itemType
  ) {
    totalItems
    nextCursor
    status
    entitlementsGroups {
      externalParentId
      localized
      inherited
      externalId
      externalTenantId
      name
      itemTypes
      entitlements {
        externalId
        permissions
        functionDefinition {
          externalId
          externalTenantId
          group
          value
          category
          types
        }
      }
    }
  }
}
    `;
var GetTenantEnrollmentEntitlementsGroupsGQL = class _GetTenantEnrollmentEntitlementsGroupsGQL extends Apollo.Query {
  document = GetTenantEnrollmentEntitlementsGroupsDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetTenantEnrollmentEntitlementsGroupsGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetTenantEnrollmentEntitlementsGroupsGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetTenantEnrollmentEntitlementsGroupsGQL,
    factory: _GetTenantEnrollmentEntitlementsGroupsGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetTenantEnrollmentEntitlementsGroupsGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetTenantEntitiesDocument = gql`
    query getTenantEntities($externalTenantId: String!) {
  getTenantEntities(externalTenantId: $externalTenantId) {
    status
    totalItems
    entities {
      externalId
      externalTenantId
      type
      subtype
    }
  }
}
    `;
var GetTenantEntitiesGQL = class _GetTenantEntitiesGQL extends Apollo.Query {
  document = GetTenantEntitiesDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetTenantEntitiesGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetTenantEntitiesGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetTenantEntitiesGQL,
    factory: _GetTenantEntitiesGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetTenantEntitiesGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetTenantEntityDocument = gql`
    query getTenantEntity($externalTenantId: String!, $externalEntityId: String!) {
  getTenantEntity(
    externalTenantId: $externalTenantId
    externalEntityId: $externalEntityId
  ) {
    type
    subtype
    externalId
    externalTenantId
    accounts {
      id
    }
    users {
      externalId
      externalTenantId
      externalIDPReference
      userRole
    }
  }
}
    `;
var GetTenantEntityGQL = class _GetTenantEntityGQL extends Apollo.Query {
  document = GetTenantEntityDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetTenantEntityGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetTenantEntityGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetTenantEntityGQL,
    factory: _GetTenantEntityGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetTenantEntityGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetTenantEntityAccountsDocument = gql`
    query getTenantEntityAccounts($externalTenantId: String!, $externalEntityId: String!) {
  getTenantEntityAccounts(
    externalTenantId: $externalTenantId
    externalEntityId: $externalEntityId
  ) {
    status
    totalItems
    accounts {
      externalId
      externalTenantId
    }
  }
}
    `;
var GetTenantEntityAccountsGQL = class _GetTenantEntityAccountsGQL extends Apollo.Query {
  document = GetTenantEntityAccountsDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetTenantEntityAccountsGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetTenantEntityAccountsGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetTenantEntityAccountsGQL,
    factory: _GetTenantEntityAccountsGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetTenantEntityAccountsGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetTenantEntityUsersDocument = gql`
    query getTenantEntityUsers($externalTenantId: String!, $externalEntityId: String!) {
  getTenantEntityUsers(
    externalTenantId: $externalTenantId
    externalEntityId: $externalEntityId
  ) {
    status
    totalItems
    users {
      externalId
      externalTenantId
      externalIDPReference
      userRole
    }
  }
}
    `;
var GetTenantEntityUsersGQL = class _GetTenantEntityUsersGQL extends Apollo.Query {
  document = GetTenantEntityUsersDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetTenantEntityUsersGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetTenantEntityUsersGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetTenantEntityUsersGQL,
    factory: _GetTenantEntityUsersGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetTenantEntityUsersGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetTenantFeatureFlagsDocument = gql`
    query getTenantFeatureFlags {
  getTenantFeatureFlags {
    featureFlags {
      externalId
      featureFlagName
      enabled
    }
  }
}
    `;
var GetTenantFeatureFlagsGQL = class _GetTenantFeatureFlagsGQL extends Apollo.Query {
  document = GetTenantFeatureFlagsDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetTenantFeatureFlagsGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetTenantFeatureFlagsGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetTenantFeatureFlagsGQL,
    factory: _GetTenantFeatureFlagsGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetTenantFeatureFlagsGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetTenantHierarchyDocument = gql`
    query getTenantHierarchy {
  getTenantHierarchy {
    id
    externalId
    displayName
    children {
      parentId
      id
      externalParentId
      externalId
      displayName
      children {
        parentId
        id
        externalParentId
        externalId
        displayName
      }
    }
  }
}
    `;
var GetTenantHierarchyGQL = class _GetTenantHierarchyGQL extends Apollo.Query {
  document = GetTenantHierarchyDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetTenantHierarchyGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetTenantHierarchyGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetTenantHierarchyGQL,
    factory: _GetTenantHierarchyGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetTenantHierarchyGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetTenantProfileByUserDocument = gql`
    query getTenantProfileByUser($tenantId: String, $userId: String) {
  getTenantProfileByUser(tenantId: $tenantId, userId: $userId) {
    externalId
    username
    firstName
    lastName
    email
    emailVerified
    enabled
    lastLogin
    userType
    allowedActions
    addresses {
      type
      name
      line1
      line2
      line3
      city
      state
      postalCode
      country
      primary
    }
    contactPoints {
      id
      type
      name
      prefix
      value
      suffix
      primary
      mfaEnabled
    }
    entities {
      externalId
      allowedActions
      primary
      addresses {
        type
        name
        line1
        line2
        line3
        city
        state
        postalCode
        country
        primary
      }
      contactPoints {
        id
        type
        name
        prefix
        value
        suffix
        primary
        mfaEnabled
      }
    }
  }
}
    `;
var GetTenantProfileByUserGQL = class _GetTenantProfileByUserGQL extends Apollo.Query {
  document = GetTenantProfileByUserDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetTenantProfileByUserGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetTenantProfileByUserGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetTenantProfileByUserGQL,
    factory: _GetTenantProfileByUserGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetTenantProfileByUserGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetTenantUserActionConfigurationDocument = gql`
    query getTenantUserActionConfiguration {
  getTenantUserActionConfiguration {
    actionConfiguration {
      id
      actionTypeId
      target
      input
      notifications
      status
    }
  }
  getTenantActionTypeConfiguration {
    actionTypes {
      id
      name
      actionType
      actionCategory
      supportedNotifications
    }
  }
}
    `;
var GetTenantUserActionConfigurationGQL = class _GetTenantUserActionConfigurationGQL extends Apollo.Query {
  document = GetTenantUserActionConfigurationDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetTenantUserActionConfigurationGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetTenantUserActionConfigurationGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetTenantUserActionConfigurationGQL,
    factory: _GetTenantUserActionConfigurationGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetTenantUserActionConfigurationGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetTenantUserExchangeAccountsDocument = gql`
    query getTenantUserExchangeAccounts($accountID: ID, $workspaceID: ID!, $directionFilter: String!) {
  getTenantUserExchangeAccounts(
    accountID: $accountID
    workspaceID: $workspaceID
    directionFilter: $directionFilter
  ) {
    direction
    accounts {
      id
      name
      number
      title
      balances {
        availableBalance
        currentBalance
        cashBalance
        minimumBalance
        outstandingBalance
        principalBalance
        accruedInterest
        investmentBalance
        payOffAmount
        ledgerBalance
        originalPrincipal
      }
      product {
        id
        number
        type
        typeName
        subType
        subTypeName
      }
      currencyCode
      balances {
        availableBalance
      }
      routingNumbers {
        type
        number
      }
      location
      readOnly
      externalAccountCategory
      externalAccountType
    }
  }
}
    `;
var GetTenantUserExchangeAccountsGQL = class _GetTenantUserExchangeAccountsGQL extends Apollo.Query {
  document = GetTenantUserExchangeAccountsDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetTenantUserExchangeAccountsGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetTenantUserExchangeAccountsGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetTenantUserExchangeAccountsGQL,
    factory: _GetTenantUserExchangeAccountsGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetTenantUserExchangeAccountsGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetTenantUserExchangesDocument = gql`
    query getTenantUserExchanges($workspaceID: ID!, $limit: Int, $cursor: String) {
  getTenantUserExchanges(
    workspaceID: $workspaceID
    limit: $limit
    cursor: $cursor
  ) {
    nextCursor
    totalItems
    exchanges {
      id
      type
      amount
      executionDate
      debtor {
        id
        name
        number
      }
      creditor {
        id
        name
        number
      }
    }
  }
}
    `;
var GetTenantUserExchangesGQL = class _GetTenantUserExchangesGQL extends Apollo.Query {
  document = GetTenantUserExchangesDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetTenantUserExchangesGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetTenantUserExchangesGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetTenantUserExchangesGQL,
    factory: _GetTenantUserExchangesGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetTenantUserExchangesGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetTenantUserExchangesTotalDocument = gql`
    query getTenantUserExchangesTotal($workspaceID: ID!, $limit: Int, $cursor: String) {
  getTenantUserExchanges(
    workspaceID: $workspaceID
    limit: $limit
    cursor: $cursor
  ) {
    totalItems
  }
}
    `;
var GetTenantUserExchangesTotalGQL = class _GetTenantUserExchangesTotalGQL extends Apollo.Query {
  document = GetTenantUserExchangesTotalDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetTenantUserExchangesTotalGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetTenantUserExchangesTotalGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetTenantUserExchangesTotalGQL,
    factory: _GetTenantUserExchangesTotalGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetTenantUserExchangesTotalGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetTenantUserMasterPermissionProfileDocument = gql`
    query getTenantUserMasterPermissionProfile($externalTenantId: String, $externalUserId: String) {
  getTenantUserMasterPermissionProfile(
    externalTenantId: $externalTenantId
    externalUserId: $externalUserId
  ) {
    id
    externalId
    externalTenantId
    externalUserId
    defaultWorkspaceExternalId
    type
    isMaster
    entitledAccounts {
      externalId
      entitlementsGroups {
        externalId
      }
    }
    userEntitlementsGroups {
      externalId
    }
  }
}
    `;
var GetTenantUserMasterPermissionProfileGQL = class _GetTenantUserMasterPermissionProfileGQL extends Apollo.Query {
  document = GetTenantUserMasterPermissionProfileDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetTenantUserMasterPermissionProfileGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetTenantUserMasterPermissionProfileGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetTenantUserMasterPermissionProfileGQL,
    factory: _GetTenantUserMasterPermissionProfileGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetTenantUserMasterPermissionProfileGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetTenantUserMessagesDocument = gql`
    query getTenantUserMessages($cursor: String, $limit: Int) {
  getTenantUserMessages(cursor: $cursor, limit: $limit) {
    totalItems
    nextCursor
    threads {
      id
      topic
      updatedAt
      assignedToExternalUserId
      assignedToFirstName
      assignedToLastName
      userExternalId
      userFirstName
      userLastName
      status
      messages {
        id
        sentAt
        read
        draft
        body
        senderExternalUserId
        receiverExternalUserId
        senderFirstName
        senderLastName
        receiverFirstName
        receiverLastName
      }
    }
  }
}
    `;
var GetTenantUserMessagesGQL = class _GetTenantUserMessagesGQL extends Apollo.Query {
  document = GetTenantUserMessagesDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetTenantUserMessagesGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetTenantUserMessagesGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetTenantUserMessagesGQL,
    factory: _GetTenantUserMessagesGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetTenantUserMessagesGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetTenantUserThreadDetailsDocument = gql`
    query getTenantUserThreadDetails($threadId: String!) {
  getTenantUserThreadDetails(threadId: $threadId) {
    id
    status
    topic
    updatedAt
    userExternalId
    userFirstName
    userLastName
    assignedToExternalUserId
    assignedToFirstName
    assignedToLastName
    messages {
      id
      body
      sentAt
      draft
      read
      senderExternalUserId
      receiverExternalUserId
      senderFirstName
      senderLastName
      receiverFirstName
      receiverLastName
    }
  }
}
    `;
var GetTenantUserThreadDetailsGQL = class _GetTenantUserThreadDetailsGQL extends Apollo.Query {
  document = GetTenantUserThreadDetailsDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetTenantUserThreadDetailsGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetTenantUserThreadDetailsGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetTenantUserThreadDetailsGQL,
    factory: _GetTenantUserThreadDetailsGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetTenantUserThreadDetailsGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetUnreadMessageCountDocument = gql`
    query getUnreadMessageCount($cursor: String, $limit: Int) {
  getTenantUserMessages(cursor: $cursor, limit: $limit) {
    threads {
      messages {
        read
        senderExternalUserId
        draft
      }
    }
  }
}
    `;
var GetUnreadMessageCountGQL = class _GetUnreadMessageCountGQL extends Apollo.Query {
  document = GetUnreadMessageCountDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetUnreadMessageCountGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetUnreadMessageCountGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetUnreadMessageCountGQL,
    factory: _GetUnreadMessageCountGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetUnreadMessageCountGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetUserNameDocument = gql`
    query getUserName {
  getTenantUserProfile {
    externalId
    firstName
    lastName
  }
}
    `;
var GetUserNameGQL = class _GetUserNameGQL extends Apollo.Query {
  document = GetUserNameDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetUserNameGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetUserNameGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetUserNameGQL,
    factory: _GetUserNameGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetUserNameGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetUserLastLoginDocument = gql`
    query getUserLastLogin {
  getTenantUserProfile {
    firstName
    lastLogin
  }
}
    `;
var GetUserLastLoginGQL = class _GetUserLastLoginGQL extends Apollo.Query {
  document = GetUserLastLoginDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetUserLastLoginGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetUserLastLoginGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetUserLastLoginGQL,
    factory: _GetUserLastLoginGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetUserLastLoginGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetTenantUserProfileDocument = gql`
    query getTenantUserProfile($isUnique: Boolean) {
  getTenantUserProfile(isUnique: $isUnique) {
    externalId
    username
    firstName
    lastName
    externalTenantId
    email
    emailVerified
    enabled
    idpStatus
    userType
    lastLogin
    allowedActions
    addresses {
      type
      name
      line1
      line2
      line3
      city
      state
      postalCode
      country
      primary
    }
    contactPoints {
      id
      type
      name
      prefix
      value
      suffix
      primary
      mfaEnabled
    }
    entities {
      name
      type
      externalId
      allowedActions
      primary
      addresses {
        type
        name
        line1
        line2
        line3
        city
        state
        postalCode
        country
        primary
      }
      contactPoints {
        id
        type
        name
        prefix
        value
        suffix
        primary
        mfaEnabled
      }
    }
  }
}
    `;
var GetTenantUserProfileGQL = class _GetTenantUserProfileGQL extends Apollo.Query {
  document = GetTenantUserProfileDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetTenantUserProfileGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetTenantUserProfileGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetTenantUserProfileGQL,
    factory: _GetTenantUserProfileGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetTenantUserProfileGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetTotalWorkspaceBalancesDocument = gql`
    query getTotalWorkspaceBalances($userId: String) {
  getTotalWorkspaceBalances(userId: $userId) {
    workspaces {
      id
      name
      shortTitle
      workspaceType
      totalBalance {
        availableBalance
        count
        asOfDateTime
      }
    }
  }
}
    `;
var GetTotalWorkspaceBalancesGQL = class _GetTotalWorkspaceBalancesGQL extends Apollo.Query {
  document = GetTotalWorkspaceBalancesDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetTotalWorkspaceBalancesGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetTotalWorkspaceBalancesGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetTotalWorkspaceBalancesGQL,
    factory: _GetTotalWorkspaceBalancesGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetTotalWorkspaceBalancesGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetUserEntitlementEntitiesDocument = gql`
    query getUserEntitlementEntities {
  getUserEntitlementEntities {
    status
    messages
    totalItems
    nextCursor
    entities {
      externalId
      tenantId
      type
      subtype
    }
  }
}
    `;
var GetUserEntitlementEntitiesGQL = class _GetUserEntitlementEntitiesGQL extends Apollo.Query {
  document = GetUserEntitlementEntitiesDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetUserEntitlementEntitiesGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetUserEntitlementEntitiesGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetUserEntitlementEntitiesGQL,
    factory: _GetUserEntitlementEntitiesGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetUserEntitlementEntitiesGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var ListUserEntitlementsDocument = gql`
    query listUserEntitlements {
  listUserEntitlements {
    functionDefinition {
      types
      value
      category
    }
    permissions
  }
}
    `;
var ListUserEntitlementsGQL = class _ListUserEntitlementsGQL extends Apollo.Query {
  document = ListUserEntitlementsDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function ListUserEntitlementsGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ListUserEntitlementsGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _ListUserEntitlementsGQL,
    factory: _ListUserEntitlementsGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(ListUserEntitlementsGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetUserUnacceptedTermsDocument = gql`
    query getUserUnacceptedTerms {
  getMyUnacceptedTerms {
    userTerms {
      term {
        id
        externalId
        version
        title
        body
        createdDate
        updatedAt
      }
    }
  }
}
    `;
var GetUserUnacceptedTermsGQL = class _GetUserUnacceptedTermsGQL extends Apollo.Query {
  document = GetUserUnacceptedTermsDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetUserUnacceptedTermsGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetUserUnacceptedTermsGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetUserUnacceptedTermsGQL,
    factory: _GetUserUnacceptedTermsGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetUserUnacceptedTermsGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var ListAccountStatementsDocument = gql`
    query listAccountStatements($cursor: String, $accountID: ID!, $startDate: String, $endDate: String) {
  listAccountStatements(
    accountID: $accountID
    cursor: $cursor
    startDate: $startDate
    endDate: $endDate
  ) {
    status
    messages
    totalItems
    nextCursor
    documents {
      id
      dateCreated
      documentType
      items {
        binaries {
          format
          itemId
        }
      }
    }
  }
}
    `;
var ListAccountStatementsGQL = class _ListAccountStatementsGQL extends Apollo.Query {
  document = ListAccountStatementsDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function ListAccountStatementsGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ListAccountStatementsGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _ListAccountStatementsGQL,
    factory: _ListAccountStatementsGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(ListAccountStatementsGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var ListAccountTimeseriesDocument = gql`
    query listAccountTimeseries($accountID: ID!, $numberOfDays: Int) {
  listAccountTimeseries(accountID: $accountID, numberOfDays: $numberOfDays) {
    totalItems
    timeseries {
      seriesDateTime
      runningBalance
    }
  }
}
    `;
var ListAccountTimeseriesGQL = class _ListAccountTimeseriesGQL extends Apollo.Query {
  document = ListAccountTimeseriesDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function ListAccountTimeseriesGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ListAccountTimeseriesGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _ListAccountTimeseriesGQL,
    factory: _ListAccountTimeseriesGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(ListAccountTimeseriesGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var ListAccountTransactionsSearchDocument = gql`
    query listAccountTransactionsSearch($cursor: String, $accountID: ID!, $searchFilters: [searchFilter!]!) {
  listAccountTransactionsSearch(
    accountID: $accountID
    cursor: $cursor
    searchFilters: $searchFilters
  ) {
    totalItems
    nextCursor
    transactions {
      id
      accountId
      status
      description
      executedAmount
      runningBalance
      executedCurrencyCode
      direction
      createdDate
      postedDate
      executedDate
      memo
      type
      iconReference
      mainCategory
      latitude
      longitude
    }
  }
}
    `;
var ListAccountTransactionsSearchGQL = class _ListAccountTransactionsSearchGQL extends Apollo.Query {
  document = ListAccountTransactionsSearchDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function ListAccountTransactionsSearchGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ListAccountTransactionsSearchGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _ListAccountTransactionsSearchGQL,
    factory: _ListAccountTransactionsSearchGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(ListAccountTransactionsSearchGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var ListAccountsListTimeseriesDocument = gql`
    query listAccountsListTimeseries($workspaceID: ID!, $accountIdList: [String!], $numberOfDays: Int) {
  listAccountsListTimeseries(
    workspaceID: $workspaceID
    accountIdList: $accountIdList
    numberOfDays: $numberOfDays
  ) {
    totalItems
    timeseries {
      seriesDateTime
      runningBalance
    }
  }
}
    `;
var ListAccountsListTimeseriesGQL = class _ListAccountsListTimeseriesGQL extends Apollo.Query {
  document = ListAccountsListTimeseriesDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function ListAccountsListTimeseriesGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ListAccountsListTimeseriesGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _ListAccountsListTimeseriesGQL,
    factory: _ListAccountsListTimeseriesGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(ListAccountsListTimeseriesGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var MarkReadUserNotificationsDocument = gql`
    mutation markReadUserNotifications($notificationIdList: [String!]) {
  markReadUserNotifications(notificationIdList: $notificationIdList)
}
    `;
var MarkReadUserNotificationsGQL = class _MarkReadUserNotificationsGQL extends Apollo.Mutation {
  document = MarkReadUserNotificationsDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function MarkReadUserNotificationsGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MarkReadUserNotificationsGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _MarkReadUserNotificationsGQL,
    factory: _MarkReadUserNotificationsGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(MarkReadUserNotificationsGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var PostTenantEntityDocument = gql`
    mutation postTenantEntity($externalTenantId: String!, $createEntityDetails: CreateEntityDetails) {
  postTenantEntity(
    externalTenantId: $externalTenantId
    createEntityDetails: $createEntityDetails
  ) {
    type
    subtype
    externalId
    externalTenantId
    accounts {
      id
    }
    users {
      externalId
      externalTenantId
      externalIDPReference
      userRole
    }
  }
}
    `;
var PostTenantEntityGQL = class _PostTenantEntityGQL extends Apollo.Mutation {
  document = PostTenantEntityDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function PostTenantEntityGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PostTenantEntityGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _PostTenantEntityGQL,
    factory: _PostTenantEntityGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(PostTenantEntityGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var PutTenantEnrollmentUserDocument = gql`
    mutation putTenantEnrollmentUser($workspaceId: ID!, $userId: String!, $permissionProfileDetails: UpdatePermissionProfileDetails) {
  putTenantEnrollmentUser(
    workspaceID: $workspaceId
    userId: $userId
    permissionProfileDetails: $permissionProfileDetails
  ) {
    id
    externalId
    externalTenantId
    externalUserId
    defaultWorkspaceExternalId
    type
    isMaster
    entitledEntities {
      id
      externalId
      externalTenantId
      type
      externalPermissionProfileId
      isPrimary
    }
  }
}
    `;
var PutTenantEnrollmentUserGQL = class _PutTenantEnrollmentUserGQL extends Apollo.Mutation {
  document = PutTenantEnrollmentUserDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function PutTenantEnrollmentUserGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PutTenantEnrollmentUserGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _PutTenantEnrollmentUserGQL,
    factory: _PutTenantEnrollmentUserGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(PutTenantEnrollmentUserGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var ReadNotificationsDocument = gql`
    mutation readNotifications {
  readNotifications
}
    `;
var ReadNotificationsGQL = class _ReadNotificationsGQL extends Apollo.Mutation {
  document = ReadNotificationsDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function ReadNotificationsGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ReadNotificationsGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _ReadNotificationsGQL,
    factory: _ReadNotificationsGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(ReadNotificationsGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var DeleteTenantUserAccountDocument = gql`
    query deleteTenantUserAccount($accountId: ID!) {
  deleteTenantUserAccount(accountId: $accountId)
}
    `;
var DeleteTenantUserAccountGQL = class _DeleteTenantUserAccountGQL extends Apollo.Query {
  document = DeleteTenantUserAccountDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function DeleteTenantUserAccountGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DeleteTenantUserAccountGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _DeleteTenantUserAccountGQL,
    factory: _DeleteTenantUserAccountGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(DeleteTenantUserAccountGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var RemoveTenantUserActionConfigurationDocument = gql`
    mutation removeTenantUserActionConfiguration($actionId: ID!) {
  removeTenantUserActionConfiguration(actionId: $actionId)
}
    `;
var RemoveTenantUserActionConfigurationGQL = class _RemoveTenantUserActionConfigurationGQL extends Apollo.Mutation {
  document = RemoveTenantUserActionConfigurationDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function RemoveTenantUserActionConfigurationGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _RemoveTenantUserActionConfigurationGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _RemoveTenantUserActionConfigurationGQL,
    factory: _RemoveTenantUserActionConfigurationGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(RemoveTenantUserActionConfigurationGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var ReplyToTenantUserMessageDocument = gql`
    mutation replyToTenantUserMessage($threadId: ID!, $message: MessageInput!) {
  replyToTenantUserMessage(threadId: $threadId, message: $message)
}
    `;
var ReplyToTenantUserMessageGQL = class _ReplyToTenantUserMessageGQL extends Apollo.Mutation {
  document = ReplyToTenantUserMessageDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function ReplyToTenantUserMessageGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ReplyToTenantUserMessageGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _ReplyToTenantUserMessageGQL,
    factory: _ReplyToTenantUserMessageGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(ReplyToTenantUserMessageGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var ResendInvitationDocument = gql`
    mutation resendInvitation($externalUserId: String!) {
  resendInvitation(externalUserId: $externalUserId)
}
    `;
var ResendInvitationGQL = class _ResendInvitationGQL extends Apollo.Mutation {
  document = ResendInvitationDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function ResendInvitationGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ResendInvitationGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _ResendInvitationGQL,
    factory: _ResendInvitationGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(ResendInvitationGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var UserNotificationsDocument = gql`
    subscription UserNotifications {
  userNotifications {
    id
    title
    message
    sentDateTime
    readDateTime
    notificationType
    itemType
    referenceItemId
    isRead
    updated {
      itemType
      itemId
    }
  }
}
    `;
var UserNotificationsGQL = class _UserNotificationsGQL extends Apollo.Subscription {
  document = UserNotificationsDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function UserNotificationsGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UserNotificationsGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _UserNotificationsGQL,
    factory: _UserNotificationsGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(UserNotificationsGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var UpdateAccountDocument = gql`
    mutation UpdateAccount($accountID: ID!, $location: Location, $accountUpdate: AccountUpdateInput) {
  updateAccount(
    accountID: $accountID
    location: $location
    accountUpdate: $accountUpdate
  ) {
    id
  }
}
    `;
var UpdateAccountGQL = class _UpdateAccountGQL extends Apollo.Mutation {
  document = UpdateAccountDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function UpdateAccountGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UpdateAccountGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _UpdateAccountGQL,
    factory: _UpdateAccountGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(UpdateAccountGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var UpdateTenantAccountNameDocument = gql`
    mutation UpdateTenantAccountName($accountID: ID!, $newName: String!) {
  updateTenantAccountName(accountID: $accountID, newName: $newName) {
    newName
  }
}
    `;
var UpdateTenantAccountNameGQL = class _UpdateTenantAccountNameGQL extends Apollo.Mutation {
  document = UpdateTenantAccountNameDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function UpdateTenantAccountNameGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UpdateTenantAccountNameGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _UpdateTenantAccountNameGQL,
    factory: _UpdateTenantAccountNameGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(UpdateTenantAccountNameGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var UpdateTenantUserProfileDocument = gql`
    mutation updateTenantUserProfile($profile: UpdateTenantUserProfileRequest) {
  updateTenantUserProfile(profile: $profile) {
    externalId
    username
    firstName
    lastName
    email
    addresses {
      type
      line1
      line2
      city
      state
      postalCode
      country
    }
    contactPoints {
      type
      name
      value
    }
  }
}
    `;
var UpdateTenantUserProfileGQL = class _UpdateTenantUserProfileGQL extends Apollo.Mutation {
  document = UpdateTenantUserProfileDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function UpdateTenantUserProfileGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UpdateTenantUserProfileGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _UpdateTenantUserProfileGQL,
    factory: _UpdateTenantUserProfileGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(UpdateTenantUserProfileGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var UpdateTenantUserActionConfigurationDocument = gql`
    mutation updateTenantUserActionConfiguration($actionTypeId: ID!, $amount: String, $notifications: [String]) {
  updateTenantUserActionConfiguration(
    actionId: $actionTypeId
    userActionRequest: {input: $amount, notifications: $notifications}
  )
}
    `;
var UpdateTenantUserActionConfigurationGQL = class _UpdateTenantUserActionConfigurationGQL extends Apollo.Mutation {
  document = UpdateTenantUserActionConfigurationDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function UpdateTenantUserActionConfigurationGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UpdateTenantUserActionConfigurationGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _UpdateTenantUserActionConfigurationGQL,
    factory: _UpdateTenantUserActionConfigurationGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(UpdateTenantUserActionConfigurationGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var UpdateTenantUserCredentialsDocument = gql`
    mutation updateTenantUserCredentials($newUserName: String, $newPassword: String) {
  updateTenantUserCredentials(
    newUserName: $newUserName
    newPassword: $newUserName
  )
}
    `;
var UpdateTenantUserCredentialsGQL = class _UpdateTenantUserCredentialsGQL extends Apollo.Mutation {
  document = UpdateTenantUserCredentialsDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function UpdateTenantUserCredentialsGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UpdateTenantUserCredentialsGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _UpdateTenantUserCredentialsGQL,
    factory: _UpdateTenantUserCredentialsGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(UpdateTenantUserCredentialsGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var UpdateTenantUserMessageDocument = gql`
    mutation updateTenantUserMessage($messageId: ID!, $message: MessageInput!) {
  updateTenantUserMessage(messageId: $messageId, message: $message)
}
    `;
var UpdateTenantUserMessageGQL = class _UpdateTenantUserMessageGQL extends Apollo.Mutation {
  document = UpdateTenantUserMessageDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function UpdateTenantUserMessageGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UpdateTenantUserMessageGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _UpdateTenantUserMessageGQL,
    factory: _UpdateTenantUserMessageGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(UpdateTenantUserMessageGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var UpdateUserCardStatusDocument = gql`
    query updateUserCardStatus($accountId: ID!, $cardId: ID!, $cardAction: CardAction!) {
  updateUserCardStatus(
    accountId: $accountId
    cardId: $cardId
    cardAction: $cardAction
  ) {
    status
  }
}
    `;
var UpdateUserCardStatusGQL = class _UpdateUserCardStatusGQL extends Apollo.Query {
  document = UpdateUserCardStatusDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function UpdateUserCardStatusGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UpdateUserCardStatusGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _UpdateUserCardStatusGQL,
    factory: _UpdateUserCardStatusGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(UpdateUserCardStatusGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var ConsentAchPersonalDisclosuresDocument = gql`
    mutation consentACHPersonalDisclosures($externalAccountld: String!, $accountNumber: String!, $routingNumber: String!) {
  consentACHPersonalDisclosures(
    externalAccountld: $externalAccountld
    accountNumber: $accountNumber
    routingNumber: $routingNumber
  )
}
    `;
var ConsentAchPersonalDisclosuresGQL = class _ConsentAchPersonalDisclosuresGQL extends Apollo.Mutation {
  document = ConsentAchPersonalDisclosuresDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function ConsentAchPersonalDisclosuresGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ConsentAchPersonalDisclosuresGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _ConsentAchPersonalDisclosuresGQL,
    factory: _ConsentAchPersonalDisclosuresGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(ConsentAchPersonalDisclosuresGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var UserEntitlementChangedDocument = gql`
    subscription UserEntitlementChanged {
  userEntitlementChanged {
    functionDefinition {
      types
      value
      category
    }
    permissions
  }
}
    `;
var UserEntitlementChangedGQL = class _UserEntitlementChangedGQL extends Apollo.Subscription {
  document = UserEntitlementChangedDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function UserEntitlementChangedGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UserEntitlementChangedGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _UserEntitlementChangedGQL,
    factory: _UserEntitlementChangedGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(UserEntitlementChangedGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var ViewAccountStatementItemDocument = gql`
    query viewAccountStatementItem($statementId: String, $itemId: String) {
  viewAccountStatementItem(statementId: $statementId, itemId: $itemId)
}
    `;
var ViewAccountStatementItemGQL = class _ViewAccountStatementItemGQL extends Apollo.Query {
  document = ViewAccountStatementItemDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function ViewAccountStatementItemGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ViewAccountStatementItemGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _ViewAccountStatementItemGQL,
    factory: _ViewAccountStatementItemGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(ViewAccountStatementItemGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var ViewBannerDocument = gql`
    query viewBanner($channel: Channel!) {
  viewBanner(channel: $channel) {
    id
    name
    title
    channel
    bodyText
    ctaText
    ctaUrl
    startDateTime
    endDateTime
    insertedAt
    updatedAt
  }
}
    `;
var ViewBannerGQL = class _ViewBannerGQL extends Apollo.Query {
  document = ViewBannerDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function ViewBannerGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ViewBannerGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _ViewBannerGQL,
    factory: _ViewBannerGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(ViewBannerGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var user = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  AcceptUserPendingTermsDocument,
  AcceptUserPendingTermsGQL,
  get AccountCategory() {
    return AccountCategory$1;
  },
  get AccountType() {
    return AccountType$1;
  },
  AddTenantUserEntitiesDocument,
  AddTenantUserEntitiesGQL,
  get ApplicationStatus() {
    return ApplicationStatus$1;
  },
  get CacheStatusEnum() {
    return CacheStatusEnum$1;
  },
  get CardAction() {
    return CardAction$1;
  },
  get CardLimitType() {
    return CardLimitType$1;
  },
  get CardStatus() {
    return CardStatus$1;
  },
  get CardType() {
    return CardType$1;
  },
  get Channel() {
    return Channel$1;
  },
  ConsentAchPersonalDisclosuresDocument,
  ConsentAchPersonalDisclosuresGQL,
  get ContactTypeEnum() {
    return ContactTypeEnum$1;
  },
  get CoreStatusEnum() {
    return CoreStatusEnum$1;
  },
  CreateTenantUserActionConfigurationDocument,
  CreateTenantUserActionConfigurationGQL,
  CreateTenantUserDocument,
  CreateTenantUserGQL,
  CreateTenantUserMessageDocument,
  CreateTenantUserMessageGQL,
  DeauthorizeUserDocument,
  DeauthorizeUserGQL,
  DeleteTenantUserAccountDocument,
  DeleteTenantUserAccountGQL,
  DeleteTenantUserExchangeDocument,
  DeleteTenantUserExchangeGQL,
  DeleteTenantUserMessageDocument,
  DeleteTenantUserMessageGQL,
  get DeviceStatus() {
    return DeviceStatus$1;
  },
  get EntitlementCategory() {
    return EntitlementCategory$1;
  },
  get EntityType() {
    return EntityType$1;
  },
  get ExchangeType() {
    return ExchangeType$1;
  },
  ExecutePaymentDocument,
  ExecutePaymentGQL,
  get Facet() {
    return Facet$1;
  },
  FeatureFlagChangedDocument,
  FeatureFlagChangedGQL,
  GetAccountCardsDocument,
  GetAccountCardsGQL,
  GetAccountDetailsDocument,
  GetAccountDetailsGQL,
  GetAccountNumberUnmaskDocument,
  GetAccountNumberUnmaskGQL,
  GetAccountTransactionDocument,
  GetAccountTransactionGQL,
  GetAchBlackoutDatesAndTimeDocument,
  GetAchBlackoutDatesAndTimeGQL,
  GetSsoApplicationDetailsDocument,
  GetSsoApplicationDetailsGQL,
  GetSystemStatusDocument,
  GetSystemStatusGQL,
  GetTenantActionTypeConfigurationDocument,
  GetTenantActionTypeConfigurationGQL,
  GetTenantEnrollmentEntitlementsGroupsDocument,
  GetTenantEnrollmentEntitlementsGroupsGQL,
  GetTenantEntitiesDocument,
  GetTenantEntitiesGQL,
  GetTenantEntityAccountsDocument,
  GetTenantEntityAccountsGQL,
  GetTenantEntityDocument,
  GetTenantEntityGQL,
  GetTenantEntityUsersDocument,
  GetTenantEntityUsersGQL,
  GetTenantFeatureFlagsDocument,
  GetTenantFeatureFlagsGQL,
  GetTenantHierarchyDocument,
  GetTenantHierarchyGQL,
  GetTenantProfileByUserDocument,
  GetTenantProfileByUserGQL,
  GetTenantUserActionConfigurationDocument,
  GetTenantUserActionConfigurationGQL,
  GetTenantUserExchangeAccountsDocument,
  GetTenantUserExchangeAccountsGQL,
  GetTenantUserExchangesDocument,
  GetTenantUserExchangesGQL,
  GetTenantUserExchangesTotalDocument,
  GetTenantUserExchangesTotalGQL,
  GetTenantUserMasterPermissionProfileDocument,
  GetTenantUserMasterPermissionProfileGQL,
  GetTenantUserMessagesDocument,
  GetTenantUserMessagesGQL,
  GetTenantUserProfileDocument,
  GetTenantUserProfileGQL,
  GetTenantUserThreadDetailsDocument,
  GetTenantUserThreadDetailsGQL,
  GetTenantUsersDocument,
  GetTenantUsersGQL,
  GetTotalWorkspaceBalancesDocument,
  GetTotalWorkspaceBalancesGQL,
  GetUnreadMessageCountDocument,
  GetUnreadMessageCountGQL,
  GetUserEntitlementEntitiesDocument,
  GetUserEntitlementEntitiesGQL,
  GetUserLastLoginDocument,
  GetUserLastLoginGQL,
  GetUserNameDocument,
  GetUserNameGQL,
  GetUserUnacceptedTermsDocument,
  GetUserUnacceptedTermsGQL,
  get ItemType() {
    return ItemType$1;
  },
  get ItemTypeEnum() {
    return ItemTypeEnum$1;
  },
  get LimitFrequency() {
    return LimitFrequency$1;
  },
  ListAccountStatementsDocument,
  ListAccountStatementsGQL,
  ListAccountTimeseriesDocument,
  ListAccountTimeseriesGQL,
  ListAccountTransactionsDocument,
  ListAccountTransactionsGQL,
  ListAccountTransactionsSearchDocument,
  ListAccountTransactionsSearchGQL,
  ListAccountsDocument,
  ListAccountsGQL,
  ListAccountsListTimeseriesDocument,
  ListAccountsListTimeseriesGQL,
  ListAuditMessagesDocument,
  ListAuditMessagesGQL,
  ListAuditMessagesSearchDocument,
  ListAuditMessagesSearchGQL,
  ListExternalAccountsDocument,
  ListExternalAccountsGQL,
  ListNotificationsDocument,
  ListNotificationsGQL,
  ListUserEntitlementsDocument,
  ListUserEntitlementsGQL,
  ListWorkspacesDocument,
  ListWorkspacesGQL,
  get Location() {
    return Location$1;
  },
  MarkReadUserNotificationsDocument,
  MarkReadUserNotificationsGQL,
  get MessageThreadStatus() {
    return MessageThreadStatus$1;
  },
  get Network() {
    return Network$1;
  },
  get OperatorEnum() {
    return OperatorEnum$1;
  },
  get PaymentType() {
    return PaymentType$1;
  },
  get PermissionEnum() {
    return PermissionEnum$1;
  },
  get PermissionProfileType() {
    return PermissionProfileType$1;
  },
  get Platform() {
    return Platform$1;
  },
  PostTenantEntityDocument,
  PostTenantEntityGQL,
  PutTenantEnrollmentUserDocument,
  PutTenantEnrollmentUserGQL,
  ReadNotificationsDocument,
  ReadNotificationsGQL,
  RemoveTenantUserActionConfigurationDocument,
  RemoveTenantUserActionConfigurationGQL,
  ReplyToTenantUserMessageDocument,
  ReplyToTenantUserMessageGQL,
  ResendInvitationDocument,
  ResendInvitationGQL,
  get RuleType() {
    return RuleType$1;
  },
  SignPaymentDocument,
  SignPaymentGQL,
  get Status() {
    return Status$1;
  },
  get TransactionDirection() {
    return TransactionDirection$1;
  },
  get TransactionStatus() {
    return TransactionStatus$1;
  },
  get TypeEnum() {
    return TypeEnum$1;
  },
  UpdateAccountDocument,
  UpdateAccountGQL,
  UpdateTenantAccountNameDocument,
  UpdateTenantAccountNameGQL,
  UpdateTenantUserActionConfigurationDocument,
  UpdateTenantUserActionConfigurationGQL,
  UpdateTenantUserCredentialsDocument,
  UpdateTenantUserCredentialsGQL,
  UpdateTenantUserMessageDocument,
  UpdateTenantUserMessageGQL,
  UpdateTenantUserProfileDocument,
  UpdateTenantUserProfileGQL,
  UpdateUserCardStatusDocument,
  UpdateUserCardStatusGQL,
  UserEntitlementChangedDocument,
  UserEntitlementChangedGQL,
  UserNotificationsDocument,
  UserNotificationsGQL,
  get UserRole() {
    return UserRole$1;
  },
  get UserStatus() {
    return UserStatus$1;
  },
  get UserType() {
    return UserType$1;
  },
  ViewAccountStatementItemDocument,
  ViewAccountStatementItemGQL,
  ViewBannerDocument,
  ViewBannerGQL,
  get ViewPort() {
    return ViewPort$1;
  },
  get WorkspaceType() {
    return WorkspaceType$1;
  }
});
var AccountCategory;
(function(AccountCategory2) {
  AccountCategory2["Business"] = "BUSINESS";
  AccountCategory2["Personal"] = "PERSONAL";
})(AccountCategory || (AccountCategory = {}));
var AccountType;
(function(AccountType2) {
  AccountType2["Checking"] = "CHECKING";
  AccountType2["Loan"] = "LOAN";
  AccountType2["Savings"] = "SAVINGS";
})(AccountType || (AccountType = {}));
var ApplicationStatus;
(function(ApplicationStatus2) {
  ApplicationStatus2["Complete"] = "COMPLETE";
  ApplicationStatus2["InProgress"] = "IN_PROGRESS";
  ApplicationStatus2["Pending"] = "PENDING";
})(ApplicationStatus || (ApplicationStatus = {}));
var CacheStatusEnum;
(function(CacheStatusEnum2) {
  CacheStatusEnum2["CoreDirect"] = "CORE_DIRECT";
  CacheStatusEnum2["HubAware"] = "HUB_AWARE";
})(CacheStatusEnum || (CacheStatusEnum = {}));
var CardAction;
(function(CardAction2) {
  CardAction2["Activate"] = "ACTIVATE";
  CardAction2["Limits"] = "LIMITS";
  CardAction2["Lock"] = "LOCK";
  CardAction2["Pinrequest"] = "PINREQUEST";
  CardAction2["Pinreset"] = "PINRESET";
  CardAction2["Replace"] = "REPLACE";
  CardAction2["Unlock"] = "UNLOCK";
})(CardAction || (CardAction = {}));
var CardLimitType;
(function(CardLimitType2) {
  CardLimitType2["AtmUsage"] = "ATM_USAGE";
  CardLimitType2["InStorePurchase"] = "IN_STORE_PURCHASE";
  CardLimitType2["OnlinePurchase"] = "ONLINE_PURCHASE";
})(CardLimitType || (CardLimitType = {}));
var CardStatus;
(function(CardStatus2) {
  CardStatus2["Active"] = "ACTIVE";
  CardStatus2["Blocked"] = "BLOCKED";
  CardStatus2["Cancelled"] = "CANCELLED";
  CardStatus2["Expired"] = "EXPIRED";
  CardStatus2["Locked"] = "LOCKED";
  CardStatus2["Pending"] = "PENDING";
})(CardStatus || (CardStatus = {}));
var CardType;
(function(CardType2) {
  CardType2["Atm"] = "ATM";
  CardType2["Credit"] = "CREDIT";
  CardType2["Debit"] = "DEBIT";
  CardType2["Deposit"] = "DEPOSIT";
  CardType2["Loyalty"] = "LOYALTY";
  CardType2["Virtual"] = "VIRTUAL";
})(CardType || (CardType = {}));
var Channel;
(function(Channel2) {
  Channel2["Both"] = "BOTH";
  Channel2["Mobile"] = "MOBILE";
  Channel2["Web"] = "WEB";
})(Channel || (Channel = {}));
var ContactTypeEnum;
(function(ContactTypeEnum2) {
  ContactTypeEnum2["Email"] = "EMAIL";
  ContactTypeEnum2["Sms"] = "SMS";
  ContactTypeEnum2["Voice"] = "VOICE";
})(ContactTypeEnum || (ContactTypeEnum = {}));
var CoreStatusEnum;
(function(CoreStatusEnum2) {
  CoreStatusEnum2["Offline"] = "OFFLINE";
  CoreStatusEnum2["Online"] = "ONLINE";
  CoreStatusEnum2["Partial"] = "PARTIAL";
})(CoreStatusEnum || (CoreStatusEnum = {}));
var DeviceStatus;
(function(DeviceStatus2) {
  DeviceStatus2["Active"] = "ACTIVE";
  DeviceStatus2["Suspended"] = "SUSPENDED";
})(DeviceStatus || (DeviceStatus = {}));
var EntitlementCategory;
(function(EntitlementCategory2) {
  EntitlementCategory2["Administration"] = "ADMINISTRATION";
  EntitlementCategory2["Communication"] = "COMMUNICATION";
  EntitlementCategory2["Dashboard"] = "DASHBOARD";
  EntitlementCategory2["MoneyMovement"] = "MONEY_MOVEMENT";
  EntitlementCategory2["Notification"] = "NOTIFICATION";
  EntitlementCategory2["Overview"] = "OVERVIEW";
  EntitlementCategory2["Reporting"] = "REPORTING";
  EntitlementCategory2["Security"] = "SECURITY";
  EntitlementCategory2["SelfService"] = "SELF_SERVICE";
})(EntitlementCategory || (EntitlementCategory = {}));
var EntityType;
(function(EntityType2) {
  EntityType2["Business"] = "BUSINESS";
  EntityType2["Individual"] = "INDIVIDUAL";
  EntityType2["Person"] = "PERSON";
  EntityType2["System"] = "SYSTEM";
})(EntityType || (EntityType = {}));
var ExchangeType;
(function(ExchangeType2) {
  ExchangeType2["A2A"] = "A2A";
  ExchangeType2["Ach"] = "ACH";
  ExchangeType2["Acss"] = "ACSS";
  ExchangeType2["Billpay"] = "BILLPAY";
  ExchangeType2["Check"] = "CHECK";
  ExchangeType2["Chips"] = "CHIPS";
  ExchangeType2["Deposit"] = "DEPOSIT";
  ExchangeType2["Lvts"] = "LVTS";
  ExchangeType2["M2M"] = "M2M";
  ExchangeType2["P2P"] = "P2P";
  ExchangeType2["Quick"] = "QUICK";
  ExchangeType2["RealTime"] = "REAL_TIME";
  ExchangeType2["Reward"] = "REWARD";
  ExchangeType2["Wire"] = "WIRE";
})(ExchangeType || (ExchangeType = {}));
var Facet;
(function(Facet2) {
  Facet2["Account"] = "ACCOUNT";
  Facet2["Balance"] = "BALANCE";
  Facet2["Bank"] = "BANK";
  Facet2["Card"] = "CARD";
  Facet2["Document"] = "DOCUMENT";
  Facet2["Entity"] = "ENTITY";
  Facet2["Entityprofile"] = "ENTITYPROFILE";
  Facet2["Exchange"] = "EXCHANGE";
  Facet2["File"] = "FILE";
  Facet2["Identity"] = "IDENTITY";
  Facet2["Product"] = "PRODUCT";
  Facet2["Statement"] = "STATEMENT";
  Facet2["Transaction"] = "TRANSACTION";
})(Facet || (Facet = {}));
var ItemType;
(function(ItemType2) {
  ItemType2["Account"] = "ACCOUNT";
  ItemType2["Entitlement"] = "ENTITLEMENT";
  ItemType2["EntitlementGroup"] = "ENTITLEMENT_GROUP";
  ItemType2["Entity"] = "ENTITY";
  ItemType2["FunctionDefinition"] = "FUNCTION_DEFINITION";
  ItemType2["FunctionGroup"] = "FUNCTION_GROUP";
  ItemType2["PermissionProfile"] = "PERMISSION_PROFILE";
  ItemType2["RuleSet"] = "RULE_SET";
  ItemType2["Tenant"] = "TENANT";
  ItemType2["Undefined"] = "UNDEFINED";
  ItemType2["User"] = "USER";
})(ItemType || (ItemType = {}));
var LimitFrequency;
(function(LimitFrequency2) {
  LimitFrequency2["Daily"] = "DAILY";
  LimitFrequency2["Monthly"] = "MONTHLY";
  LimitFrequency2["Yearly"] = "YEARLY";
})(LimitFrequency || (LimitFrequency = {}));
var Location;
(function(Location2) {
  Location2["External"] = "EXTERNAL";
  Location2["Internal"] = "INTERNAL";
})(Location || (Location = {}));
var MessageThreadStatus;
(function(MessageThreadStatus2) {
  MessageThreadStatus2["Active"] = "ACTIVE";
  MessageThreadStatus2["NotStarted"] = "NOT_STARTED";
  MessageThreadStatus2["Resolved"] = "RESOLVED";
})(MessageThreadStatus || (MessageThreadStatus = {}));
var Network;
(function(Network2) {
  Network2["Mastercard"] = "MASTERCARD";
  Network2["Visa"] = "VISA";
})(Network || (Network = {}));
var OperatorEnum;
(function(OperatorEnum2) {
  OperatorEnum2["EndsWith"] = "ENDS_WITH";
  OperatorEnum2["Equal"] = "EQUAL";
  OperatorEnum2["Greater"] = "GREATER";
  OperatorEnum2["In"] = "IN";
  OperatorEnum2["Less"] = "LESS";
  OperatorEnum2["Like"] = "LIKE";
  OperatorEnum2["NotEqual"] = "NOT_EQUAL";
  OperatorEnum2["NotIn"] = "NOT_IN";
  OperatorEnum2["NotLike"] = "NOT_LIKE";
  OperatorEnum2["StartsWith"] = "STARTS_WITH";
})(OperatorEnum || (OperatorEnum = {}));
var PaymentType;
(function(PaymentType2) {
  PaymentType2["AchTransfer"] = "ACH_TRANSFER";
  PaymentType2["BillPay"] = "BILL_PAY";
  PaymentType2["InternalTransfer"] = "INTERNAL_TRANSFER";
})(PaymentType || (PaymentType = {}));
var PermissionEnum;
(function(PermissionEnum2) {
  PermissionEnum2["Admin"] = "ADMIN";
  PermissionEnum2["Approve"] = "APPROVE";
  PermissionEnum2["Create"] = "CREATE";
  PermissionEnum2["Delete"] = "DELETE";
  PermissionEnum2["List"] = "LIST";
  PermissionEnum2["Lock"] = "LOCK";
  PermissionEnum2["None"] = "NONE";
  PermissionEnum2["Read"] = "READ";
  PermissionEnum2["Reject"] = "REJECT";
  PermissionEnum2["Reset"] = "RESET";
  PermissionEnum2["Transact"] = "TRANSACT";
  PermissionEnum2["Unlock"] = "UNLOCK";
  PermissionEnum2["Update"] = "UPDATE";
})(PermissionEnum || (PermissionEnum = {}));
var PermissionProfileType;
(function(PermissionProfileType2) {
  PermissionProfileType2["Employee"] = "EMPLOYEE";
  PermissionProfileType2["User"] = "USER";
})(PermissionProfileType || (PermissionProfileType = {}));
var Platform;
(function(Platform2) {
  Platform2["Android"] = "ANDROID";
  Platform2["Ios"] = "IOS";
  Platform2["Mobile"] = "MOBILE";
  Platform2["Web"] = "WEB";
})(Platform || (Platform = {}));
var RuleType;
(function(RuleType2) {
  RuleType2["Products"] = "PRODUCTS";
  RuleType2["Users"] = "USERS";
})(RuleType || (RuleType = {}));
var Status;
(function(Status2) {
  Status2["Approved"] = "APPROVED";
  Status2["Pending"] = "PENDING";
  Status2["Rejected"] = "REJECTED";
})(Status || (Status = {}));
var TransactionDirection;
(function(TransactionDirection2) {
  TransactionDirection2["Credit"] = "CREDIT";
  TransactionDirection2["Debit"] = "DEBIT";
})(TransactionDirection || (TransactionDirection = {}));
var TransactionStatus;
(function(TransactionStatus2) {
  TransactionStatus2["Hold"] = "HOLD";
  TransactionStatus2["Pending"] = "PENDING";
  TransactionStatus2["Posted"] = "POSTED";
  TransactionStatus2["Rejected"] = "REJECTED";
})(TransactionStatus || (TransactionStatus = {}));
var TypeEnum;
(function(TypeEnum2) {
  TypeEnum2["Business"] = "BUSINESS";
  TypeEnum2["Individual"] = "INDIVIDUAL";
  TypeEnum2["Person"] = "PERSON";
  TypeEnum2["System"] = "SYSTEM";
})(TypeEnum || (TypeEnum = {}));
var UserRole;
(function(UserRole2) {
  UserRole2["Employee"] = "EMPLOYEE";
  UserRole2["Undefined"] = "UNDEFINED";
  UserRole2["User"] = "USER";
})(UserRole || (UserRole = {}));
var UserStatus;
(function(UserStatus2) {
  UserStatus2["Lock"] = "LOCK";
  UserStatus2["Unlock"] = "UNLOCK";
})(UserStatus || (UserStatus = {}));
var UserType;
(function(UserType2) {
  UserType2["Authorized"] = "AUTHORIZED";
  UserType2["BankAdmin"] = "BANK_ADMIN";
  UserType2["EntityAdmin"] = "ENTITY_ADMIN";
  UserType2["PlatformAdmin"] = "PLATFORM_ADMIN";
  UserType2["TenantAdmin"] = "TENANT_ADMIN";
})(UserType || (UserType = {}));
var ViewPort;
(function(ViewPort2) {
  ViewPort2["Large"] = "LARGE";
  ViewPort2["Medium"] = "MEDIUM";
  ViewPort2["Small"] = "SMALL";
  ViewPort2["XLarge"] = "X_LARGE";
  ViewPort2["XSmall"] = "X_SMALL";
})(ViewPort || (ViewPort = {}));
var WorkspaceType;
(function(WorkspaceType2) {
  WorkspaceType2["Business"] = "BUSINESS";
  WorkspaceType2["Combine"] = "COMBINE";
  WorkspaceType2["Employee"] = "EMPLOYEE";
  WorkspaceType2["Retail"] = "RETAIL";
})(WorkspaceType || (WorkspaceType = {}));
var ItemTypeEnum;
(function(ItemTypeEnum2) {
  ItemTypeEnum2["Account"] = "ACCOUNT";
  ItemTypeEnum2["Card"] = "CARD";
  ItemTypeEnum2["Document"] = "DOCUMENT";
  ItemTypeEnum2["Exchange"] = "EXCHANGE";
  ItemTypeEnum2["Message"] = "MESSAGE";
  ItemTypeEnum2["Transaction"] = "TRANSACTION";
  ItemTypeEnum2["User"] = "USER";
})(ItemTypeEnum || (ItemTypeEnum = {}));
(function(TypeEnum2) {
  TypeEnum2["Debug"] = "DEBUG";
  TypeEnum2["Error"] = "ERROR";
  TypeEnum2["Info"] = "INFO";
  TypeEnum2["Success"] = "SUCCESS";
  TypeEnum2["Warning"] = "WARNING";
})(TypeEnum || (TypeEnum = {}));
var AssignMessageThreadsDocument = gql`
    mutation assignMessageThreads($threadIds: [String]!, $assignee: String!) {
  assignMessageThreads(threadIds: $threadIds, assignee: $assignee)
}
    `;
var AssignMessageThreadsGQL = class _AssignMessageThreadsGQL extends Apollo.Mutation {
  document = AssignMessageThreadsDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function AssignMessageThreadsGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AssignMessageThreadsGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _AssignMessageThreadsGQL,
    factory: _AssignMessageThreadsGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(AssignMessageThreadsGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var CreateBannerDocument = gql`
    mutation createBanner($bannerRequest: BannerRequest!) {
  createBanner(bannerRequest: $bannerRequest)
}
    `;
var CreateBannerGQL = class _CreateBannerGQL extends Apollo.Mutation {
  document = CreateBannerDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function CreateBannerGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CreateBannerGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _CreateBannerGQL,
    factory: _CreateBannerGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(CreateBannerGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var CreateTenantEmployeeMessageDocument = gql`
    mutation createTenantEmployeeMessage($message: MessageInput!) {
  createTenantEmployeeMessage(message: $message)
}
    `;
var CreateTenantEmployeeMessageGQL = class _CreateTenantEmployeeMessageGQL extends Apollo.Mutation {
  document = CreateTenantEmployeeMessageDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function CreateTenantEmployeeMessageGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CreateTenantEmployeeMessageGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _CreateTenantEmployeeMessageGQL,
    factory: _CreateTenantEmployeeMessageGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(CreateTenantEmployeeMessageGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var CreateTenantEntitlementGroupDocument = gql`
    mutation createTenantEntitlementGroup($input: EntitlementsGroupsInput) {
  createTenantEntitlementGroup(entitlementGroup: $input) {
    externalParentId
    localized
    inherited
    externalId
    externalTenantId
    name
    segments
    itemTypes
    userTypes
    entitlements {
      externalId
      permissions
      functionDefinition {
        externalId
        externalTenantId
        group
        value
        category
        types
      }
    }
  }
}
    `;
var CreateTenantEntitlementGroupGQL = class _CreateTenantEntitlementGroupGQL extends Apollo.Mutation {
  document = CreateTenantEntitlementGroupDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function CreateTenantEntitlementGroupGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CreateTenantEntitlementGroupGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _CreateTenantEntitlementGroupGQL,
    factory: _CreateTenantEntitlementGroupGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(CreateTenantEntitlementGroupGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var CreateTenantRuleSetDocument = gql`
    mutation createTenantRuleSet($externalTenantId: String!, $ruleSetRequest: RuleSetPostRequest!) {
  createTenantRuleSet(
    externalTenantId: $externalTenantId
    ruleSetRequest: $ruleSetRequest
  ) {
    id
    externalId
    externalParentId
    externalTenantId
    name
    inherited
    localized
    type
    segment
    functionDefinition {
      externalId
      group
      value
      category
    }
    limits {
      frequency
      debitAmount
      creditAmount
      count
    }
  }
}
    `;
var CreateTenantRuleSetGQL = class _CreateTenantRuleSetGQL extends Apollo.Mutation {
  document = CreateTenantRuleSetDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function CreateTenantRuleSetGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CreateTenantRuleSetGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _CreateTenantRuleSetGQL,
    factory: _CreateTenantRuleSetGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(CreateTenantRuleSetGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var DeleteBannerDocument = gql`
    mutation deleteBanner($bannerId: String!) {
  deleteBanner(bannerId: $bannerId)
}
    `;
var DeleteBannerGQL = class _DeleteBannerGQL extends Apollo.Mutation {
  document = DeleteBannerDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function DeleteBannerGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DeleteBannerGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _DeleteBannerGQL,
    factory: _DeleteBannerGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(DeleteBannerGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var DisableEntitlementsGroupDocument = gql`
    mutation disableEntitlementsGroup($entitlementsGroupId: String!) {
  disableEntitlementsGroup(entitlementsGroupId: $entitlementsGroupId)
}
    `;
var DisableEntitlementsGroupGQL = class _DisableEntitlementsGroupGQL extends Apollo.Mutation {
  document = DisableEntitlementsGroupDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function DisableEntitlementsGroupGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DisableEntitlementsGroupGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _DisableEntitlementsGroupGQL,
    factory: _DisableEntitlementsGroupGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(DisableEntitlementsGroupGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var EditBannerDocument = gql`
    mutation editBanner($bannerId: String!, $bannerRequest: BannerRequest!) {
  editBanner(bannerId: $bannerId, bannerRequest: $bannerRequest)
}
    `;
var EditBannerGQL = class _EditBannerGQL extends Apollo.Mutation {
  document = EditBannerDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function EditBannerGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _EditBannerGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _EditBannerGQL,
    factory: _EditBannerGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(EditBannerGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var EmployeeEntitlementChangedDocument = gql`
    subscription EmployeeEntitlementChanged {
  employeeEntitlementChanged {
    functionDefinition {
      types
      value
      category
    }
    permissions
  }
}
    `;
var EmployeeEntitlementChangedGQL = class _EmployeeEntitlementChangedGQL extends Apollo.Subscription {
  document = EmployeeEntitlementChangedDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function EmployeeEntitlementChangedGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _EmployeeEntitlementChangedGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _EmployeeEntitlementChangedGQL,
    factory: _EmployeeEntitlementChangedGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(EmployeeEntitlementChangedGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var EnableEntitlementsGroupDocument = gql`
    mutation enableEntitlementsGroup($entitlementsGroupId: String!) {
  enableEntitlementsGroup(entitlementsGroupId: $entitlementsGroupId)
}
    `;
var EnableEntitlementsGroupGQL = class _EnableEntitlementsGroupGQL extends Apollo.Mutation {
  document = EnableEntitlementsGroupDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function EnableEntitlementsGroupGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _EnableEntitlementsGroupGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _EnableEntitlementsGroupGQL,
    factory: _EnableEntitlementsGroupGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(EnableEntitlementsGroupGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var EnrollPrimaryUserDocument = gql`
    mutation enrollPrimaryUser($externalTenantId: String!, $enrollPrimaryUserRequest: EnrollPrimaryUserRequest) {
  enrollPrimaryUser(
    externalTenantId: $externalTenantId
    enrollPrimaryUserRequest: $enrollPrimaryUserRequest
  ) {
    entitlementsUser {
      externalId
      externalTenantId
      externalWorkflowId
      userRole
    }
    idpUser {
      externalId
      username
      email
      firstName
      lastName
    }
    permissionProfileDetails {
      externalId
      externalUserId
      defaultWorkspaceExternalId
      isMaster
      type
      entitledAccounts {
        externalId
        entitlementsGroups {
          name
          externalId
          itemTypes
        }
      }
      entitledEntities {
        externalId
        entitlementsGroups {
          name
          externalId
          itemTypes
        }
      }
      userEntitlementsGroups {
        name
        externalId
        itemTypes
      }
    }
  }
}
    `;
var EnrollPrimaryUserGQL = class _EnrollPrimaryUserGQL extends Apollo.Mutation {
  document = EnrollPrimaryUserDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function EnrollPrimaryUserGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _EnrollPrimaryUserGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _EnrollPrimaryUserGQL,
    factory: _EnrollPrimaryUserGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(EnrollPrimaryUserGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetAccountCardsEmployeeDocument = gql`
    query getAccountCardsEmployee($accountId: ID!, $externalTenantId: String) {
  getAccountCardsEmployee(
    accountId: $accountId
    externalTenantId: $externalTenantId
  ) {
    type
    id
    subtype
    name
    number
    startDate
    expiryDate
    closeDate
    holderName
    network
    status
    currencyCode
    attributes {
      name
      value
    }
    cardLimit {
      id
      channel
      frequency
      amount
      maxAmount
      minAmount
      type
    }
    accounts {
      id
    }
  }
}
    `;
var GetAccountCardsEmployeeGQL = class _GetAccountCardsEmployeeGQL extends Apollo.Query {
  document = GetAccountCardsEmployeeDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetAccountCardsEmployeeGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetAccountCardsEmployeeGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetAccountCardsEmployeeGQL,
    factory: _GetAccountCardsEmployeeGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetAccountCardsEmployeeGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetActiveBannersDocument = gql`
    query getActiveBanners {
  getActiveBanners {
    id
    name
    title
    channel
    bodyText
    ctaText
    ctaUrl
    startDateTime
    endDateTime
    insertedAt
    updatedAt
  }
}
    `;
var GetActiveBannersGQL = class _GetActiveBannersGQL extends Apollo.Query {
  document = GetActiveBannersDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetActiveBannersGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetActiveBannersGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetActiveBannersGQL,
    factory: _GetActiveBannersGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetActiveBannersGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetEntitlementsGroupDocument = gql`
    query getEntitlementsGroup($externalTenantId: String, $externalEntitlementsGroupId: String!) {
  getEntitlementsGroup(
    externalTenantId: $externalTenantId
    externalEntitlementsGroupId: $externalEntitlementsGroupId
  ) {
    id
    enabled
    externalParentId
    localized
    inherited
    externalId
    externalTenantId
    name
    itemTypes
    userTypes
    segments
    entitlements {
      externalId
      permissions
      functionDefinition {
        externalId
        externalTenantId
        group
        value
        category
        types
      }
    }
  }
}
    `;
var GetEntitlementsGroupGQL = class _GetEntitlementsGroupGQL extends Apollo.Query {
  document = GetEntitlementsGroupDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetEntitlementsGroupGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetEntitlementsGroupGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetEntitlementsGroupGQL,
    factory: _GetEntitlementsGroupGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetEntitlementsGroupGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetEntityDetailsDocument = gql`
    query getEntityDetails($tenantId: String!, $externalEntityId: String!, $masked: Boolean) {
  getEntityDetails(
    tenantId: $tenantId
    externalEntityId: $externalEntityId
    masked: $masked
  ) {
    entity {
      id
      name
      addresses {
        type
        line1
        line2
        line3
        city
        state
        postalCode
        country
        primary
      }
      contactPoints {
        id
        type
        name
        value
        primary
      }
      taxInformation {
        taxId
      }
    }
    entityProfiles {
      entityProfiles {
        id
        fullname
      }
    }
  }
}
    `;
var GetEntityDetailsGQL = class _GetEntityDetailsGQL extends Apollo.Query {
  document = GetEntityDetailsDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetEntityDetailsGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetEntityDetailsGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetEntityDetailsGQL,
    factory: _GetEntityDetailsGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetEntityDetailsGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetEntityProfileDetailsDocument = gql`
    query getEntityProfileDetails($tenantId: String!, $externalEntityProfileId: String!, $masked: Boolean) {
  getEntityProfileDetails(
    tenantId: $tenantId
    externalEntityProfileId: $externalEntityProfileId
    masked: $masked
  ) {
    entityProfile {
      type
      id
      fullname
      firstname
      lastname
      addresses {
        type
        line1
        line2
        city
        state
        postalCode
        country
        primary
      }
      contactPoints {
        id
        type
        name
        value
        primary
      }
      taxInformation {
        type
        taxId
      }
    }
    entities {
      entities {
        id
        name
      }
    }
  }
}
    `;
var GetEntityProfileDetailsGQL = class _GetEntityProfileDetailsGQL extends Apollo.Query {
  document = GetEntityProfileDetailsDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetEntityProfileDetailsGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetEntityProfileDetailsGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetEntityProfileDetailsGQL,
    factory: _GetEntityProfileDetailsGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetEntityProfileDetailsGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetEntityProfileUnmaskedTaxIdDocument = gql`
    query getEntityProfileUnmaskedTaxId($tenantId: String!, $externalEntityProfileId: String!, $masked: Boolean) {
  getEntityProfileDetails(
    tenantId: $tenantId
    externalEntityProfileId: $externalEntityProfileId
    masked: $masked
  ) {
    entityProfile {
      taxInformation {
        type
        taxId
      }
    }
  }
}
    `;
var GetEntityProfileUnmaskedTaxIdGQL = class _GetEntityProfileUnmaskedTaxIdGQL extends Apollo.Query {
  document = GetEntityProfileUnmaskedTaxIdDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetEntityProfileUnmaskedTaxIdGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetEntityProfileUnmaskedTaxIdGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetEntityProfileUnmaskedTaxIdGQL,
    factory: _GetEntityProfileUnmaskedTaxIdGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetEntityProfileUnmaskedTaxIdGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetEntityUnmaskedTaxIdDocument = gql`
    query getEntityUnmaskedTaxId($tenantId: String!, $externalEntityId: String!, $masked: Boolean) {
  getEntityDetails(
    tenantId: $tenantId
    externalEntityId: $externalEntityId
    masked: $masked
  ) {
    entity {
      taxInformation {
        taxId
      }
    }
  }
}
    `;
var GetEntityUnmaskedTaxIdGQL = class _GetEntityUnmaskedTaxIdGQL extends Apollo.Query {
  document = GetEntityUnmaskedTaxIdDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetEntityUnmaskedTaxIdGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetEntityUnmaskedTaxIdGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetEntityUnmaskedTaxIdGQL,
    factory: _GetEntityUnmaskedTaxIdGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetEntityUnmaskedTaxIdGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetPaymentFunctionDefinitionsByTenantRuleSetsDocument = gql`
    query getPaymentFunctionDefinitionsByTenantRuleSets($externalTenantId: String!, $cursor: String) {
  getPaymentFunctionDefinitionsByTenantRuleSets(
    externalTenantId: $externalTenantId
    cursor: $cursor
  ) {
    status
    totalItems
    nextCursor
    functionDefinitions {
      externalId
      externalTenantId
      group
      value
    }
  }
}
    `;
var GetPaymentFunctionDefinitionsByTenantRuleSetsGQL = class _GetPaymentFunctionDefinitionsByTenantRuleSetsGQL extends Apollo.Query {
  document = GetPaymentFunctionDefinitionsByTenantRuleSetsDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetPaymentFunctionDefinitionsByTenantRuleSetsGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetPaymentFunctionDefinitionsByTenantRuleSetsGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetPaymentFunctionDefinitionsByTenantRuleSetsGQL,
    factory: _GetPaymentFunctionDefinitionsByTenantRuleSetsGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetPaymentFunctionDefinitionsByTenantRuleSetsGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetTenantAccountExchangesEmployeeDocument = gql`
    query getTenantAccountExchangesEmployee($accountId: ID!, $externalTenantId: String, $cursor: String, $limit: Int) {
  getTenantAccountExchangesEmployee(
    accountId: $accountId
    externalTenantId: $externalTenantId
    cursor: $cursor
    limit: $limit
  ) {
    nextCursor
    totalItems
    exchanges {
      id
      type
      amount
      executionDate
      debtor {
        id
        number
      }
      creditor {
        id
        number
      }
    }
  }
}
    `;
var GetTenantAccountExchangesEmployeeGQL = class _GetTenantAccountExchangesEmployeeGQL extends Apollo.Query {
  document = GetTenantAccountExchangesEmployeeDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetTenantAccountExchangesEmployeeGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetTenantAccountExchangesEmployeeGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetTenantAccountExchangesEmployeeGQL,
    factory: _GetTenantAccountExchangesEmployeeGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetTenantAccountExchangesEmployeeGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetTenantAccountSummaryDocument = gql`
    query getTenantAccountSummary($externalTenantId: String!, $externalAccountId: String!, $masked: Boolean) {
  getTenantAccountSummary(
    externalTenantId: $externalTenantId
    externalAccountId: $externalAccountId
    masked: $masked
  ) {
    account {
      id
      type
      number
      name
      routingnumbers {
        type
        number
      }
      balances {
        availableBalance
        currentBalance
      }
      dateOpened
      dateClosed
      status
      creditInterest {
        rate
        termsUnit
        terms
        perDiem
        frequency
        interestRateType
      }
      creditInformation {
        interestPaidYTD
        interestEarnedCM
      }
    }
    entityProfiles {
      status
      totalItems
      identities {
        externalId
        fullname
        firstname
        lastname
        lastLogin
        status
        preferences {
          name
          value
        }
      }
    }
    entities {
      status
      totalItems
      entities {
        id
        name
        type
      }
    }
  }
}
    `;
var GetTenantAccountSummaryGQL = class _GetTenantAccountSummaryGQL extends Apollo.Query {
  document = GetTenantAccountSummaryDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetTenantAccountSummaryGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetTenantAccountSummaryGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetTenantAccountSummaryGQL,
    factory: _GetTenantAccountSummaryGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetTenantAccountSummaryGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetTenantEmployeeAssignedMessagesDocument = gql`
    query getTenantEmployeeAssignedMessages($cursor: String, $includeAllAssigned: Boolean, $statuses: [MessageThreadStatus]) {
  getTenantEmployeeAssignedMessages(
    cursor: $cursor
    includeAllAssigned: $includeAllAssigned
    statuses: $statuses
  ) {
    totalItems
    nextCursor
    threads {
      id
      status
      topic
      updatedAt
      userExternalId
      userFirstName
      userLastName
      assignedToExternalUserId
      assignedToFirstName
      assignedToLastName
      messages {
        id
        body
        sentAt
        draft
        read
        senderExternalUserId
        receiverExternalUserId
        senderFirstName
        senderLastName
        receiverFirstName
        receiverLastName
      }
    }
  }
}
    `;
var GetTenantEmployeeAssignedMessagesGQL = class _GetTenantEmployeeAssignedMessagesGQL extends Apollo.Query {
  document = GetTenantEmployeeAssignedMessagesDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetTenantEmployeeAssignedMessagesGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetTenantEmployeeAssignedMessagesGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetTenantEmployeeAssignedMessagesGQL,
    factory: _GetTenantEmployeeAssignedMessagesGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetTenantEmployeeAssignedMessagesGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetTenantEmployeeEntitlementsGroupsDocument = gql`
    query getTenantEmployeeEntitlementsGroups($externalTenantId: String) {
  getTenantEmployeeEntitlementsGroups(externalTenantId: $externalTenantId) {
    totalItems
    status
    entitlementsGroups {
      id
      enabled
      segments
      externalParentId
      localized
      inherited
      externalId
      externalTenantId
      name
      itemTypes
      userTypes
      entitlements {
        externalId
        permissions
        functionDefinition {
          externalId
          externalTenantId
          group
          value
          category
          types
        }
      }
    }
  }
}
    `;
var GetTenantEmployeeEntitlementsGroupsGQL = class _GetTenantEmployeeEntitlementsGroupsGQL extends Apollo.Query {
  document = GetTenantEmployeeEntitlementsGroupsDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetTenantEmployeeEntitlementsGroupsGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetTenantEmployeeEntitlementsGroupsGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetTenantEmployeeEntitlementsGroupsGQL,
    factory: _GetTenantEmployeeEntitlementsGroupsGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetTenantEmployeeEntitlementsGroupsGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetTenantEmployeeUnassignedMessagesDocument = gql`
    query getTenantEmployeeUnassignedMessages($cursor: String) {
  getTenantEmployeeUnassignedMessages(cursor: $cursor) {
    totalItems
    nextCursor
    threads {
      id
      status
      topic
      updatedAt
      userExternalId
      userFirstName
      userLastName
      assignedToExternalUserId
      assignedToFirstName
      assignedToLastName
      messages {
        id
        body
        draft
        read
        sentAt
        senderExternalUserId
        receiverExternalUserId
        senderFirstName
        senderLastName
        receiverFirstName
        receiverLastName
      }
    }
  }
}
    `;
var GetTenantEmployeeUnassignedMessagesGQL = class _GetTenantEmployeeUnassignedMessagesGQL extends Apollo.Query {
  document = GetTenantEmployeeUnassignedMessagesDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetTenantEmployeeUnassignedMessagesGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetTenantEmployeeUnassignedMessagesGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetTenantEmployeeUnassignedMessagesGQL,
    factory: _GetTenantEmployeeUnassignedMessagesGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetTenantEmployeeUnassignedMessagesGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetTenantEntityProfileTaxIdDocument = gql`
    query getTenantEntityProfileTaxId($externalTenantId: String!, $externalEntityProfileId: String!, $masked: Boolean) {
  getTenantEntitySummaryDetails(
    externalTenantId: $externalTenantId
    externalEntityProfileId: $externalEntityProfileId
    masked: $masked
  ) {
    entity {
      id
      taxInformation {
        type
        taxId
      }
    }
  }
}
    `;
var GetTenantEntityProfileTaxIdGQL = class _GetTenantEntityProfileTaxIdGQL extends Apollo.Query {
  document = GetTenantEntityProfileTaxIdDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetTenantEntityProfileTaxIdGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetTenantEntityProfileTaxIdGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetTenantEntityProfileTaxIdGQL,
    factory: _GetTenantEntityProfileTaxIdGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetTenantEntityProfileTaxIdGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetTenantEntitySummaryDetailsDocument = gql`
    query getTenantEntitySummaryDetails($externalTenantId: String!, $externalEntityProfileId: String!, $masked: Boolean) {
  getTenantEntitySummaryDetails(
    externalTenantId: $externalTenantId
    externalEntityProfileId: $externalEntityProfileId
    masked: $masked
  ) {
    entity {
      id
      fullname
      taxInformation {
        type
        taxId
      }
      preferences {
        name
        value
      }
      addresses {
        type
        line1
        line2
        line3
        city
        state
        postalCode
        country
        primary
      }
    }
    entityProfiles {
      status
      totalItems
      identities {
        status
        externalId
        fullname
        firstname
        lastname
        lastLogin
        preferences {
          name
          value
        }
      }
    }
    accounts {
      status
      totalItems
      accounts {
        id
        type
        name
        number
        status
        dateClosed
        preferences {
          name
          value
        }
        balances {
          availableBalance
          currentBalance
        }
      }
    }
  }
}
    `;
var GetTenantEntitySummaryDetailsGQL = class _GetTenantEntitySummaryDetailsGQL extends Apollo.Query {
  document = GetTenantEntitySummaryDetailsDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetTenantEntitySummaryDetailsGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetTenantEntitySummaryDetailsGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetTenantEntitySummaryDetailsGQL,
    factory: _GetTenantEntitySummaryDetailsGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetTenantEntitySummaryDetailsGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetTenantFunctionDefinitionsDocument = gql`
    query getTenantFunctionDefinitions($externalTenantId: String!, $limit: Int, $cursor: String) {
  getTenantFunctionDefinitions(
    externalTenantId: $externalTenantId
    limit: $limit
    cursor: $cursor
  ) {
    status
    totalItems
    nextCursor
    allPermissions
    functionDefinitions {
      externalId
      externalTenantId
      group
      value
      featureFlagName
      enabled
      allowedPermissions
    }
  }
}
    `;
var GetTenantFunctionDefinitionsGQL = class _GetTenantFunctionDefinitionsGQL extends Apollo.Query {
  document = GetTenantFunctionDefinitionsDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetTenantFunctionDefinitionsGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetTenantFunctionDefinitionsGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetTenantFunctionDefinitionsGQL,
    factory: _GetTenantFunctionDefinitionsGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetTenantFunctionDefinitionsGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetTenantNewEntitiesDocument = gql`
    query getTenantNewEntities {
  getTenantNewEntities {
    entities {
      id
      name
      addresses {
        type
        line1
        line2
        line3
        city
        state
        postalCode
        country
        primary
      }
      contactPoints {
        id
        type
        name
        prefix
        value
        suffix
        primary
      }
      taxInformation {
        type
        taxId
      }
    }
  }
}
    `;
var GetTenantNewEntitiesGQL = class _GetTenantNewEntitiesGQL extends Apollo.Query {
  document = GetTenantNewEntitiesDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetTenantNewEntitiesGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetTenantNewEntitiesGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetTenantNewEntitiesGQL,
    factory: _GetTenantNewEntitiesGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetTenantNewEntitiesGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetTenantNewUsersDocument = gql`
    query getTenantNewUsers {
  getTenantNewUsers {
    entityProfiles {
      type
      id
      fullname
      firstname
      lastname
      addresses {
        type
        line1
        line2
        city
        state
        postalCode
        country
        primary
      }
      contactPoints {
        id
        type
        name
        value
        primary
      }
      taxInformation {
        type
        taxId
      }
    }
  }
}
    `;
var GetTenantNewUsersGQL = class _GetTenantNewUsersGQL extends Apollo.Query {
  document = GetTenantNewUsersDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetTenantNewUsersGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetTenantNewUsersGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetTenantNewUsersGQL,
    factory: _GetTenantNewUsersGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetTenantNewUsersGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetTenantRuleSetByIdDocument = gql`
    query getTenantRuleSetById($externalTenantId: String!, $internalRuleSetId: String!) {
  getTenantRuleSetById(
    externalTenantId: $externalTenantId
    internalRuleSetId: $internalRuleSetId
  ) {
    externalId
    name
    inherited
    localized
    segment
    functionDefinition {
      externalId
      group
      value
      category
    }
    limits {
      frequency
      debitAmount
      creditAmount
      count
    }
  }
}
    `;
var GetTenantRuleSetByIdGQL = class _GetTenantRuleSetByIdGQL extends Apollo.Query {
  document = GetTenantRuleSetByIdDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetTenantRuleSetByIdGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetTenantRuleSetByIdGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetTenantRuleSetByIdGQL,
    factory: _GetTenantRuleSetByIdGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetTenantRuleSetByIdGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetTenantRuleSetsDocument = gql`
    query getTenantRuleSets($externalTenantId: String!, $limit: Int, $cursor: String) {
  getTenantRuleSets(
    externalTenantId: $externalTenantId
    limit: $limit
    cursor: $cursor
  ) {
    status
    totalItems
    nextCursor
    ruleSets {
      id
      externalId
      externalParentId
      externalTenantId
      name
      inherited
      localized
      segment
      type
      functionDefinition {
        externalId
        group
        value
        category
      }
      limits {
        frequency
        debitAmount
        creditAmount
        count
      }
    }
  }
}
    `;
var GetTenantRuleSetsGQL = class _GetTenantRuleSetsGQL extends Apollo.Query {
  document = GetTenantRuleSetsDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetTenantRuleSetsGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetTenantRuleSetsGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetTenantRuleSetsGQL,
    factory: _GetTenantRuleSetsGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetTenantRuleSetsGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetTenantSegmentsDocument = gql`
    query getTenantSegments($externalTenantId: String, $limit: Int, $cursor: String) {
  getTenantSegments(
    externalTenantId: $externalTenantId
    limit: $limit
    cursor: $cursor
  ) {
    status
    totalItems
    nextCursor
    segments {
      externalId
      name
      tier
      type
      conditions {
        key
        value
      }
    }
  }
}
    `;
var GetTenantSegmentsGQL = class _GetTenantSegmentsGQL extends Apollo.Query {
  document = GetTenantSegmentsDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetTenantSegmentsGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetTenantSegmentsGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetTenantSegmentsGQL,
    factory: _GetTenantSegmentsGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetTenantSegmentsGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetTenantUserMasterPermissionProfileEmployeeDocument = gql`
    query getTenantUserMasterPermissionProfileEmployee($externalUserId: String!) {
  getTenantUserMasterPermissionProfileEmployee(externalUserId: $externalUserId) {
    id
    externalId
    externalTenantId
    externalUserId
    defaultWorkspaceExternalId
    type
    isMaster
    workspaces {
      id
    }
    entitledEntities {
      externalId
      name
      type
      isPrimary
      entitlementsGroups {
        name
        externalId
      }
    }
    entitledAccounts {
      externalId
      externalEntityId
      name
      accountNumber
      entitlementsGroups {
        name
        externalId
      }
    }
    userEntitlementsGroups {
      externalId
      name
    }
  }
}
    `;
var GetTenantUserMasterPermissionProfileEmployeeGQL = class _GetTenantUserMasterPermissionProfileEmployeeGQL extends Apollo.Query {
  document = GetTenantUserMasterPermissionProfileEmployeeDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetTenantUserMasterPermissionProfileEmployeeGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetTenantUserMasterPermissionProfileEmployeeGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetTenantUserMasterPermissionProfileEmployeeGQL,
    factory: _GetTenantUserMasterPermissionProfileEmployeeGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetTenantUserMasterPermissionProfileEmployeeGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetTenantUserProfileEmployeeDocument = gql`
    query getTenantUserProfileEmployee($externalUserId: String, $masked: Boolean) {
  getTenantUserProfileEmployee(externalUserId: $externalUserId, masked: $masked) {
    username
    fullName
    firstName
    lastName
    email
    segments
    dateOfBirth
    status
    idpStatus
    lastLogin
    externalId
    userType
    taxInformation {
      taxId
      type
    }
    addresses {
      type
      name
      line1
      line2
      line3
      city
      state
      postalCode
      country
      primary
    }
    contactPoints {
      id
      type
      name
      prefix
      value
      suffix
      primary
      mfaEnabled
    }
    entities {
      externalId
      name
    }
  }
}
    `;
var GetTenantUserProfileEmployeeGQL = class _GetTenantUserProfileEmployeeGQL extends Apollo.Query {
  document = GetTenantUserProfileEmployeeDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetTenantUserProfileEmployeeGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetTenantUserProfileEmployeeGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetTenantUserProfileEmployeeGQL,
    factory: _GetTenantUserProfileEmployeeGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetTenantUserProfileEmployeeGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetTenantAdminProfileEmployeeDocument = gql`
    query getTenantAdminProfileEmployee($externalUserId: String, $masked: Boolean) {
  getTenantUserProfileEmployee(externalUserId: $externalUserId, masked: $masked) {
    username
    fullName
    firstName
    lastName
    email
    segments
    idpStatus
    lastLogin
    externalId
    userType
  }
}
    `;
var GetTenantAdminProfileEmployeeGQL = class _GetTenantAdminProfileEmployeeGQL extends Apollo.Query {
  document = GetTenantAdminProfileEmployeeDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetTenantAdminProfileEmployeeGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetTenantAdminProfileEmployeeGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetTenantAdminProfileEmployeeGQL,
    factory: _GetTenantAdminProfileEmployeeGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetTenantAdminProfileEmployeeGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetTenantUserProfileEmployeeMaskedDocument = gql`
    query getTenantUserProfileEmployeeMasked($masked: Boolean) {
  getTenantUserProfileEmployee(masked: $masked) {
    username
    externalId
    status
    name
    firstName
    lastName
    email
    userType
    segments
  }
}
    `;
var GetTenantUserProfileEmployeeMaskedGQL = class _GetTenantUserProfileEmployeeMaskedGQL extends Apollo.Query {
  document = GetTenantUserProfileEmployeeMaskedDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetTenantUserProfileEmployeeMaskedGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetTenantUserProfileEmployeeMaskedGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetTenantUserProfileEmployeeMaskedGQL,
    factory: _GetTenantUserProfileEmployeeMaskedGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetTenantUserProfileEmployeeMaskedGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetTenantUserProfileTaxIdDocument = gql`
    query getTenantUserProfileTaxId($externalUserId: String, $masked: Boolean) {
  getTenantUserProfileEmployee(externalUserId: $externalUserId, masked: $masked) {
    status
    idpStatus
    taxInformation {
      taxId
      type
    }
  }
}
    `;
var GetTenantUserProfileTaxIdGQL = class _GetTenantUserProfileTaxIdGQL extends Apollo.Query {
  document = GetTenantUserProfileTaxIdDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetTenantUserProfileTaxIdGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetTenantUserProfileTaxIdGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetTenantUserProfileTaxIdGQL,
    factory: _GetTenantUserProfileTaxIdGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetTenantUserProfileTaxIdGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetUserAccountEntitlementsGroupsDocument = gql`
    query getUserAccountEntitlementsGroups($externalUserId: String!, $externalAccountId: String!) {
  getUserAccountEntitlementsGroups(
    externalUserId: $externalUserId
    externalAccountId: $externalAccountId
  ) {
    externalId
    name
    assigned
  }
}
    `;
var GetUserAccountEntitlementsGroupsGQL = class _GetUserAccountEntitlementsGroupsGQL extends Apollo.Query {
  document = GetUserAccountEntitlementsGroupsDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetUserAccountEntitlementsGroupsGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetUserAccountEntitlementsGroupsGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetUserAccountEntitlementsGroupsGQL,
    factory: _GetUserAccountEntitlementsGroupsGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetUserAccountEntitlementsGroupsGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetUserEntitlementsGroupsDocument = gql`
    query getUserEntitlementsGroups($externalUserId: String!) {
  getUserEntitlementsGroups(externalUserId: $externalUserId) {
    externalId
    assigned
    name
  }
}
    `;
var GetUserEntitlementsGroupsGQL = class _GetUserEntitlementsGroupsGQL extends Apollo.Query {
  document = GetUserEntitlementsGroupsDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetUserEntitlementsGroupsGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetUserEntitlementsGroupsGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetUserEntitlementsGroupsGQL,
    factory: _GetUserEntitlementsGroupsGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetUserEntitlementsGroupsGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetUserLimitSummaryDocument = gql`
    query getUserLimitSummary($externalTenantId: String!, $externalUserId: String!, $group: String, $value: String) {
  getUserLimitSummary(
    externalTenantId: $externalTenantId
    externalUserId: $externalUserId
    group: $group
    value: $value
  ) {
    fullName
    entityLimits {
      entityExternalId
      entityName
      entityType
      isPrimary
      limitUsage {
        frequency
        debitAmount
        creditAmount
        count
        usedLimit {
          debitRemaining
          creditRemaining
          countRemaining
        }
        remainingLimit {
          debitRemaining
          creditRemaining
          countRemaining
        }
        usedLimitByUser {
          debitRemaining
          creditRemaining
          countRemaining
        }
      }
      accountLimits {
        accountExternalId
        accountName
        accountNumber
        limitUsage {
          frequency
          debitAmount
          creditAmount
          count
          usedLimit {
            debitRemaining
            creditRemaining
            countRemaining
          }
          remainingLimit {
            debitRemaining
            creditRemaining
            countRemaining
          }
          usedLimitByUser {
            debitRemaining
            creditRemaining
            countRemaining
          }
        }
      }
    }
  }
}
    `;
var GetUserLimitSummaryGQL = class _GetUserLimitSummaryGQL extends Apollo.Query {
  document = GetUserLimitSummaryDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetUserLimitSummaryGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetUserLimitSummaryGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetUserLimitSummaryGQL,
    factory: _GetUserLimitSummaryGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetUserLimitSummaryGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetUserProfileSummaryDocument = gql`
    query getUserProfileSummary($externalUserId: ID!, $externalTenantId: String!) {
  getUserProfileSummary(
    externalUserId: $externalUserId
    externalTenantId: $externalTenantId
  ) {
    userProfile {
      username
      userType
      status
      idpStatus
      fullName
      firstName
      lastName
      lastLogin
      entities {
        primary
        name
        externalId
      }
    }
    entitledEntityAccounts {
      entity {
        name
        externalId
      }
      accounts {
        status
        messages
        totalItems
        nextCursor
        accounts {
          status
          id
          number
          name
        }
      }
    }
  }
}
    `;
var GetUserProfileSummaryGQL = class _GetUserProfileSummaryGQL extends Apollo.Query {
  document = GetUserProfileSummaryDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetUserProfileSummaryGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetUserProfileSummaryGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetUserProfileSummaryGQL,
    factory: _GetUserProfileSummaryGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetUserProfileSummaryGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var GetUserTermsDocument = gql`
    query getUserTerms($externalUserId: String!) {
  getUserTerms(externalUserId: $externalUserId) {
    userTerms {
      term {
        id
        externalId
        version
        title
        body
        createdDate
        updatedAt
      }
      isAccepted
      acceptedDate
    }
  }
}
    `;
var GetUserTermsGQL = class _GetUserTermsGQL extends Apollo.Query {
  document = GetUserTermsDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function GetUserTermsGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GetUserTermsGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GetUserTermsGQL,
    factory: _GetUserTermsGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GetUserTermsGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var ListAccountStatementsEmployeeDocument = gql`
    query listAccountStatementsEmployee($accountId: ID!, $externalTenantId: String, $cursor: String, $startDate: String, $endDate: String) {
  listAccountStatementsEmployee(
    accountId: $accountId
    externalTenantId: $externalTenantId
    cursor: $cursor
    startDate: $startDate
    endDate: $endDate
  ) {
    status
    messages
    totalItems
    nextCursor
    documents {
      id
      dateCreated
      documentType
      items {
        binaries {
          format
          itemId
        }
      }
    }
  }
}
    `;
var ListAccountStatementsEmployeeGQL = class _ListAccountStatementsEmployeeGQL extends Apollo.Query {
  document = ListAccountStatementsEmployeeDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function ListAccountStatementsEmployeeGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ListAccountStatementsEmployeeGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _ListAccountStatementsEmployeeGQL,
    factory: _ListAccountStatementsEmployeeGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(ListAccountStatementsEmployeeGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var ListAccountTransactionsEmployeeDocument = gql`
    query listAccountTransactionsEmployee($accountId: ID!, $externalTenantId: String, $cursor: String) {
  listAccountTransactionsEmployee(
    accountId: $accountId
    externalTenantId: $externalTenantId
    cursor: $cursor
  ) {
    totalItems
    nextCursor
    transactions {
      id
      accountId
      status
      description
      executedAmount
      runningBalance
      executedCurrencyCode
      direction
      type
      iconReference
      createdDate
      postedDate
      executedDate
      memo
      mainCategory
    }
  }
}
    `;
var ListAccountTransactionsEmployeeGQL = class _ListAccountTransactionsEmployeeGQL extends Apollo.Query {
  document = ListAccountTransactionsEmployeeDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function ListAccountTransactionsEmployeeGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ListAccountTransactionsEmployeeGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _ListAccountTransactionsEmployeeGQL,
    factory: _ListAccountTransactionsEmployeeGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(ListAccountTransactionsEmployeeGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var ListAccountsEmployeeDocument = gql`
    query listAccountsEmployee($externalTenantId: String!, $externalUserId: String!, $masked: Boolean!) {
  listAccountsEmployee(
    externalTenantId: $externalTenantId
    externalUserId: $externalUserId
    masked: $masked
  ) {
    id
    name
    type
    number
    status
    dateOpened
    userType
    balances {
      availableBalance
      currentBalance
    }
  }
}
    `;
var ListAccountsEmployeeGQL = class _ListAccountsEmployeeGQL extends Apollo.Query {
  document = ListAccountsEmployeeDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function ListAccountsEmployeeGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ListAccountsEmployeeGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _ListAccountsEmployeeGQL,
    factory: _ListAccountsEmployeeGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(ListAccountsEmployeeGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var ListEmployeeEntitlementsDocument = gql`
    query listEmployeeEntitlements {
  listEmployeeEntitlements {
    functionDefinition {
      types
      value
      category
    }
    permissions
  }
}
    `;
var ListEmployeeEntitlementsGQL = class _ListEmployeeEntitlementsGQL extends Apollo.Query {
  document = ListEmployeeEntitlementsDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function ListEmployeeEntitlementsGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ListEmployeeEntitlementsGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _ListEmployeeEntitlementsGQL,
    factory: _ListEmployeeEntitlementsGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(ListEmployeeEntitlementsGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var ListEmployeeWorkspacesDocument = gql`
    query listEmployeeWorkspaces {
  listEmployeeWorkspaces {
    defaultId
    workspaces {
      id
      name
      shortTitle
      workspaceType
    }
  }
}
    `;
var ListEmployeeWorkspacesGQL = class _ListEmployeeWorkspacesGQL extends Apollo.Query {
  document = ListEmployeeWorkspacesDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function ListEmployeeWorkspacesGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ListEmployeeWorkspacesGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _ListEmployeeWorkspacesGQL,
    factory: _ListEmployeeWorkspacesGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(ListEmployeeWorkspacesGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var ListTenantAuditGroupsDocument = gql`
    query listTenantAuditGroups($externalTenantId: String!, $externalUserId: String!, $permissions: [PermissionEnum]!, $startDateTime: String!, $endDateTime: String!, $cursor: String!) {
  listTenantAuditGroups(
    externalTenantId: $externalTenantId
    externalUserId: $externalUserId
    permissions: $permissions
    startDateTime: $startDateTime
    endDateTime: $endDateTime
    cursor: $cursor
  ) {
    nextCursor
    auditGroups {
      externalUserId
      correlationId
      messageKey
      permission
      messageStatus
      createdDate
      metadata {
        key
        value
      }
      auditMessages {
        id
        description
        permission
        messageCategory
        messageStatus
        messageType
        createdDate
        userAgent
        sessionState
        showInFeed
        metaData
      }
      username
      firstName
      lastName
      userAgent
    }
  }
}
    `;
var ListTenantAuditGroupsGQL = class _ListTenantAuditGroupsGQL extends Apollo.Query {
  document = ListTenantAuditGroupsDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function ListTenantAuditGroupsGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ListTenantAuditGroupsGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _ListTenantAuditGroupsGQL,
    factory: _ListTenantAuditGroupsGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(ListTenantAuditGroupsGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var ListThreadAssignableBankAdministratorsDocument = gql`
    query listThreadAssignableBankAdministrators($cursor: String, $threadIds: [String]) {
  listThreadAssignableBankAdministrators(cursor: $cursor, threadIds: $threadIds) {
    totalItems
    nextCursor
    users {
      firstName
      lastName
      externalId
    }
  }
}
    `;
var ListThreadAssignableBankAdministratorsGQL = class _ListThreadAssignableBankAdministratorsGQL extends Apollo.Query {
  document = ListThreadAssignableBankAdministratorsDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function ListThreadAssignableBankAdministratorsGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ListThreadAssignableBankAdministratorsGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _ListThreadAssignableBankAdministratorsGQL,
    factory: _ListThreadAssignableBankAdministratorsGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(ListThreadAssignableBankAdministratorsGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var ReplyToTenantEmployeeMessageDocument = gql`
    mutation replyToTenantEmployeeMessage($threadId: ID!, $message: MessageInput!) {
  replyToTenantEmployeeMessage(threadId: $threadId, message: $message)
}
    `;
var ReplyToTenantEmployeeMessageGQL = class _ReplyToTenantEmployeeMessageGQL extends Apollo.Mutation {
  document = ReplyToTenantEmployeeMessageDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function ReplyToTenantEmployeeMessageGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ReplyToTenantEmployeeMessageGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _ReplyToTenantEmployeeMessageGQL,
    factory: _ReplyToTenantEmployeeMessageGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(ReplyToTenantEmployeeMessageGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var ResendPrimaryAdminInvitationDocument = gql`
    mutation resendPrimaryAdminInvitation($externalUserId: String!) {
  resendPrimaryAdminInvitation(externalUserId: $externalUserId)
}
    `;
var ResendPrimaryAdminInvitationGQL = class _ResendPrimaryAdminInvitationGQL extends Apollo.Mutation {
  document = ResendPrimaryAdminInvitationDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function ResendPrimaryAdminInvitationGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ResendPrimaryAdminInvitationGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _ResendPrimaryAdminInvitationGQL,
    factory: _ResendPrimaryAdminInvitationGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(ResendPrimaryAdminInvitationGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var SearchFilterDocument = gql`
    query searchFilter($facetList: [Facet!]!, $includeEnrolled: Boolean!, $searchFilters: [searchFilter!]!) {
  search(
    facetList: $facetList
    includeEnrolled: $includeEnrolled
    searchFilters: $searchFilters
  ) {
    searchResultList {
      status
      totalItems
      results {
        facet
        isEnrolled
        account {
          id
          type
          number
          name
          balances {
            availableBalance
            currentBalance
          }
          metaData {
            additional {
              name
              value
            }
          }
        }
        profile {
          id
          fullname
          firstname
          lastname
          metaData {
            additional {
              name
              value
            }
          }
          taxInformation {
            type
            taxId
          }
          preferences {
            name
            value
          }
          addresses {
            type
            line1
            line2
            line3
            city
            state
            postalCode
            country
            primary
          }
          contactPoints {
            type
            name
            value
            primary
          }
        }
        entity {
          id
          name
          metaData {
            additional {
              name
              value
            }
          }
          taxInformation {
            type
            taxId
          }
          addresses {
            type
            line1
            line2
            line3
            city
            state
            postalCode
            country
            primary
          }
          contactPoints {
            type
            name
            value
            primary
          }
        }
      }
    }
  }
}
    `;
var SearchFilterGQL = class _SearchFilterGQL extends Apollo.Query {
  document = SearchFilterDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function SearchFilterGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SearchFilterGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _SearchFilterGQL,
    factory: _SearchFilterGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(SearchFilterGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var SearchMessageTopicUsersDocument = gql`
    query searchMessageTopicUsers($nameQuery: String, $messageTopicId: String) {
  searchMessageTopicUsers(nameQuery: $nameQuery, messageTopicId: $messageTopicId) {
    externalId
    firstname
    lastname
    email
  }
}
    `;
var SearchMessageTopicUsersGQL = class _SearchMessageTopicUsersGQL extends Apollo.Query {
  document = SearchMessageTopicUsersDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function SearchMessageTopicUsersGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SearchMessageTopicUsersGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _SearchMessageTopicUsersGQL,
    factory: _SearchMessageTopicUsersGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(SearchMessageTopicUsersGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var UpdateTenantEmployeeMessageDocument = gql`
    mutation updateTenantEmployeeMessage($messageId: ID!, $message: MessageInput!) {
  updateTenantEmployeeMessage(messageId: $messageId, message: $message)
}
    `;
var UpdateTenantEmployeeMessageGQL = class _UpdateTenantEmployeeMessageGQL extends Apollo.Mutation {
  document = UpdateTenantEmployeeMessageDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function UpdateTenantEmployeeMessageGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UpdateTenantEmployeeMessageGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _UpdateTenantEmployeeMessageGQL,
    factory: _UpdateTenantEmployeeMessageGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(UpdateTenantEmployeeMessageGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var UpdateTenantEntitlementGroupDocument = gql`
    mutation updateTenantEntitlementGroup($externalEntitlementsGroupId: String!, $input: EntitlementsGroupsInput) {
  updateTenantEntitlementGroup(
    externalEntitlementsGroupId: $externalEntitlementsGroupId
    entitlementGroup: $input
  ) {
    externalParentId
    localized
    inherited
    externalId
    externalTenantId
    name
    itemTypes
    userTypes
    segments
    entitlements {
      externalId
      permissions
      functionDefinition {
        externalId
        externalTenantId
        group
        value
        category
        types
      }
    }
  }
}
    `;
var UpdateTenantEntitlementGroupGQL = class _UpdateTenantEntitlementGroupGQL extends Apollo.Mutation {
  document = UpdateTenantEntitlementGroupDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function UpdateTenantEntitlementGroupGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UpdateTenantEntitlementGroupGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _UpdateTenantEntitlementGroupGQL,
    factory: _UpdateTenantEntitlementGroupGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(UpdateTenantEntitlementGroupGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var UpdateTenantRuleSetDocument = gql`
    mutation updateTenantRuleSet($externalTenantId: String!, $internalRuleSetId: String!, $ruleSetRequest: RuleSetPutRequest!) {
  updateTenantRuleSet(
    externalTenantId: $externalTenantId
    internalRuleSetId: $internalRuleSetId
    ruleSetRequest: $ruleSetRequest
  ) {
    id
    externalId
    externalParentId
    externalTenantId
    name
    inherited
    localized
    type
    segment
    functionDefinition {
      externalId
      group
      value
      category
    }
    limits {
      frequency
      debitAmount
      creditAmount
      count
    }
  }
}
    `;
var UpdateTenantRuleSetGQL = class _UpdateTenantRuleSetGQL extends Apollo.Mutation {
  document = UpdateTenantRuleSetDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function UpdateTenantRuleSetGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UpdateTenantRuleSetGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _UpdateTenantRuleSetGQL,
    factory: _UpdateTenantRuleSetGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(UpdateTenantRuleSetGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var UpdateThreadStatusDocument = gql`
    mutation updateThreadStatus($threadId: String!, $status: MessageThreadStatus!) {
  updateThreadStatus(threadId: $threadId, status: $status)
}
    `;
var UpdateThreadStatusGQL = class _UpdateThreadStatusGQL extends Apollo.Mutation {
  document = UpdateThreadStatusDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function UpdateThreadStatusGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UpdateThreadStatusGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _UpdateThreadStatusGQL,
    factory: _UpdateThreadStatusGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(UpdateThreadStatusGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var UpdateUserAccountsEntitlementsGroupsDocument = gql`
    mutation updateUserAccountsEntitlementsGroups($externalUserId: String!, $userAccountsEntitlementsGroups: [AccountEntitlementsGroupsUpdate!]) {
  updateUserAccountsEntitlementsGroups(
    externalUserId: $externalUserId
    userAccountsEntitlementsGroups: $userAccountsEntitlementsGroups
  )
}
    `;
var UpdateUserAccountsEntitlementsGroupsGQL = class _UpdateUserAccountsEntitlementsGroupsGQL extends Apollo.Mutation {
  document = UpdateUserAccountsEntitlementsGroupsDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function UpdateUserAccountsEntitlementsGroupsGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UpdateUserAccountsEntitlementsGroupsGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _UpdateUserAccountsEntitlementsGroupsGQL,
    factory: _UpdateUserAccountsEntitlementsGroupsGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(UpdateUserAccountsEntitlementsGroupsGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var UpdateUserEntitlementsGroupsDocument = gql`
    mutation updateUserEntitlementsGroups($externalUserId: String!, $userEntitlementsGroups: EntitlementsGroupsUpdate!) {
  updateUserEntitlementsGroups(
    externalUserId: $externalUserId
    userEntitlementsGroups: $userEntitlementsGroups
  )
}
    `;
var UpdateUserEntitlementsGroupsGQL = class _UpdateUserEntitlementsGroupsGQL extends Apollo.Mutation {
  document = UpdateUserEntitlementsGroupsDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function UpdateUserEntitlementsGroupsGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UpdateUserEntitlementsGroupsGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _UpdateUserEntitlementsGroupsGQL,
    factory: _UpdateUserEntitlementsGroupsGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(UpdateUserEntitlementsGroupsGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var UpdateUserStatusDocument = gql`
    mutation updateUserStatus($externalTenantId: String!, $externalUserId: String!, $userStatus: UserStatus!) {
  updateUserStatus(
    externalTenantId: $externalTenantId
    externalUserId: $externalUserId
    userStatus: $userStatus
  )
}
    `;
var UpdateUserStatusGQL = class _UpdateUserStatusGQL extends Apollo.Mutation {
  document = UpdateUserStatusDocument;
  constructor(apollo) {
    super(apollo);
  }
  static \u0275fac = function UpdateUserStatusGQL_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UpdateUserStatusGQL)(i0.\u0275\u0275inject(Apollo.Apollo));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _UpdateUserStatusGQL,
    factory: _UpdateUserStatusGQL.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(UpdateUserStatusGQL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: Apollo.Apollo,
    decorators: [{
      type: Inject,
      args: [Apollo.Apollo]
    }]
  }], null);
})();
var employee = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  get AccountCategory() {
    return AccountCategory;
  },
  get AccountType() {
    return AccountType;
  },
  get ApplicationStatus() {
    return ApplicationStatus;
  },
  AssignMessageThreadsDocument,
  AssignMessageThreadsGQL,
  get CacheStatusEnum() {
    return CacheStatusEnum;
  },
  get CardAction() {
    return CardAction;
  },
  get CardLimitType() {
    return CardLimitType;
  },
  get CardStatus() {
    return CardStatus;
  },
  get CardType() {
    return CardType;
  },
  get Channel() {
    return Channel;
  },
  get ContactTypeEnum() {
    return ContactTypeEnum;
  },
  get CoreStatusEnum() {
    return CoreStatusEnum;
  },
  CreateBannerDocument,
  CreateBannerGQL,
  CreateTenantEmployeeMessageDocument,
  CreateTenantEmployeeMessageGQL,
  CreateTenantEntitlementGroupDocument,
  CreateTenantEntitlementGroupGQL,
  CreateTenantRuleSetDocument,
  CreateTenantRuleSetGQL,
  DeleteBannerDocument,
  DeleteBannerGQL,
  get DeviceStatus() {
    return DeviceStatus;
  },
  DisableEntitlementsGroupDocument,
  DisableEntitlementsGroupGQL,
  EditBannerDocument,
  EditBannerGQL,
  EmployeeEntitlementChangedDocument,
  EmployeeEntitlementChangedGQL,
  EnableEntitlementsGroupDocument,
  EnableEntitlementsGroupGQL,
  EnrollPrimaryUserDocument,
  EnrollPrimaryUserGQL,
  get EntitlementCategory() {
    return EntitlementCategory;
  },
  get EntityType() {
    return EntityType;
  },
  get ExchangeType() {
    return ExchangeType;
  },
  get Facet() {
    return Facet;
  },
  GetAccountCardsEmployeeDocument,
  GetAccountCardsEmployeeGQL,
  GetActiveBannersDocument,
  GetActiveBannersGQL,
  GetEntitlementsGroupDocument,
  GetEntitlementsGroupGQL,
  GetEntityDetailsDocument,
  GetEntityDetailsGQL,
  GetEntityProfileDetailsDocument,
  GetEntityProfileDetailsGQL,
  GetEntityProfileUnmaskedTaxIdDocument,
  GetEntityProfileUnmaskedTaxIdGQL,
  GetEntityUnmaskedTaxIdDocument,
  GetEntityUnmaskedTaxIdGQL,
  GetPaymentFunctionDefinitionsByTenantRuleSetsDocument,
  GetPaymentFunctionDefinitionsByTenantRuleSetsGQL,
  GetTenantAccountExchangesEmployeeDocument,
  GetTenantAccountExchangesEmployeeGQL,
  GetTenantAccountSummaryDocument,
  GetTenantAccountSummaryGQL,
  GetTenantAdminProfileEmployeeDocument,
  GetTenantAdminProfileEmployeeGQL,
  GetTenantEmployeeAssignedMessagesDocument,
  GetTenantEmployeeAssignedMessagesGQL,
  GetTenantEmployeeEntitlementsGroupsDocument,
  GetTenantEmployeeEntitlementsGroupsGQL,
  GetTenantEmployeeUnassignedMessagesDocument,
  GetTenantEmployeeUnassignedMessagesGQL,
  GetTenantEntityProfileTaxIdDocument,
  GetTenantEntityProfileTaxIdGQL,
  GetTenantEntitySummaryDetailsDocument,
  GetTenantEntitySummaryDetailsGQL,
  GetTenantFunctionDefinitionsDocument,
  GetTenantFunctionDefinitionsGQL,
  GetTenantNewEntitiesDocument,
  GetTenantNewEntitiesGQL,
  GetTenantNewUsersDocument,
  GetTenantNewUsersGQL,
  GetTenantRuleSetByIdDocument,
  GetTenantRuleSetByIdGQL,
  GetTenantRuleSetsDocument,
  GetTenantRuleSetsGQL,
  GetTenantSegmentsDocument,
  GetTenantSegmentsGQL,
  GetTenantUserMasterPermissionProfileEmployeeDocument,
  GetTenantUserMasterPermissionProfileEmployeeGQL,
  GetTenantUserProfileEmployeeDocument,
  GetTenantUserProfileEmployeeGQL,
  GetTenantUserProfileEmployeeMaskedDocument,
  GetTenantUserProfileEmployeeMaskedGQL,
  GetTenantUserProfileTaxIdDocument,
  GetTenantUserProfileTaxIdGQL,
  GetUserAccountEntitlementsGroupsDocument,
  GetUserAccountEntitlementsGroupsGQL,
  GetUserEntitlementsGroupsDocument,
  GetUserEntitlementsGroupsGQL,
  GetUserLimitSummaryDocument,
  GetUserLimitSummaryGQL,
  GetUserProfileSummaryDocument,
  GetUserProfileSummaryGQL,
  GetUserTermsDocument,
  GetUserTermsGQL,
  get ItemType() {
    return ItemType;
  },
  get ItemTypeEnum() {
    return ItemTypeEnum;
  },
  get LimitFrequency() {
    return LimitFrequency;
  },
  ListAccountStatementsEmployeeDocument,
  ListAccountStatementsEmployeeGQL,
  ListAccountTransactionsEmployeeDocument,
  ListAccountTransactionsEmployeeGQL,
  ListAccountsEmployeeDocument,
  ListAccountsEmployeeGQL,
  ListEmployeeEntitlementsDocument,
  ListEmployeeEntitlementsGQL,
  ListEmployeeWorkspacesDocument,
  ListEmployeeWorkspacesGQL,
  ListTenantAuditGroupsDocument,
  ListTenantAuditGroupsGQL,
  ListThreadAssignableBankAdministratorsDocument,
  ListThreadAssignableBankAdministratorsGQL,
  get Location() {
    return Location;
  },
  get MessageThreadStatus() {
    return MessageThreadStatus;
  },
  get Network() {
    return Network;
  },
  get OperatorEnum() {
    return OperatorEnum;
  },
  get PaymentType() {
    return PaymentType;
  },
  get PermissionEnum() {
    return PermissionEnum;
  },
  get PermissionProfileType() {
    return PermissionProfileType;
  },
  get Platform() {
    return Platform;
  },
  ReplyToTenantEmployeeMessageDocument,
  ReplyToTenantEmployeeMessageGQL,
  ResendPrimaryAdminInvitationDocument,
  ResendPrimaryAdminInvitationGQL,
  get RuleType() {
    return RuleType;
  },
  SearchFilterDocument,
  SearchFilterGQL,
  SearchMessageTopicUsersDocument,
  SearchMessageTopicUsersGQL,
  get Status() {
    return Status;
  },
  get TransactionDirection() {
    return TransactionDirection;
  },
  get TransactionStatus() {
    return TransactionStatus;
  },
  get TypeEnum() {
    return TypeEnum;
  },
  UpdateTenantEmployeeMessageDocument,
  UpdateTenantEmployeeMessageGQL,
  UpdateTenantEntitlementGroupDocument,
  UpdateTenantEntitlementGroupGQL,
  UpdateTenantRuleSetDocument,
  UpdateTenantRuleSetGQL,
  UpdateThreadStatusDocument,
  UpdateThreadStatusGQL,
  UpdateUserAccountsEntitlementsGroupsDocument,
  UpdateUserAccountsEntitlementsGroupsGQL,
  UpdateUserEntitlementsGroupsDocument,
  UpdateUserEntitlementsGroupsGQL,
  UpdateUserStatusDocument,
  UpdateUserStatusGQL,
  get UserRole() {
    return UserRole;
  },
  get UserStatus() {
    return UserStatus;
  },
  get UserType() {
    return UserType;
  },
  get ViewPort() {
    return ViewPort;
  },
  get WorkspaceType() {
    return WorkspaceType;
  }
});
export {
  AUTH_TOKEN_PROVIDER,
  CORRELATION_ID_FN,
  ConsentAchPersonalDisclosuresGQL,
  DeleteTenantUserAccountGQL,
  DeleteTenantUserExchangeGQL,
  EXTRA_HEADERS_PROVIDER,
  EmployeeEntitlementChangedGQL,
  employee as EmployeeGql,
  ExecutePaymentGQL,
  FeatureFlagChangedGQL,
  GRAPHQL_CACHE_TYPE_POLICIES,
  GRAPHQL_ENDPOINTS,
  GetAccountCardsGQL,
  GetAccountDetailsGQL,
  GetAccountNumberUnmaskGQL,
  GetAchBlackoutDatesAndTimeGQL,
  GetSsoApplicationDetailsGQL,
  GetTenantFeatureFlagsGQL,
  GetTenantUserExchangeAccountsGQL,
  GetTenantUserExchangesGQL,
  GetTenantUserExchangesTotalGQL,
  GetTenantUserProfileGQL,
  GetTotalWorkspaceBalancesGQL,
  GetUserLastLoginGQL,
  GetUserNameGQL,
  ListAccountTransactionsGQL,
  ListAccountTransactionsSearchGQL,
  ListAccountsGQL,
  ListEmployeeEntitlementsGQL,
  ListEmployeeWorkspacesGQL,
  ListExternalAccountsGQL,
  ListUserEntitlementsGQL,
  ListWorkspacesGQL,
  SignPaymentGQL,
  TRANSMIT_HEADER_PROVIDER,
  UpdateAccountGQL,
  UserEntitlementChangedGQL,
  user as UserGql,
  buildApolloClientOptions,
  createErrorLink,
  getDefaultTypePolicies,
  provideTrexisGraphqlClients
};
//# sourceMappingURL=_trexis_platform_api_client_graphql_shared_sdk.JpSeeAHXWd-dev.js.map
