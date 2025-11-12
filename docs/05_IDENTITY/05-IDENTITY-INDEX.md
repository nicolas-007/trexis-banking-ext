# Identity System Documentation Index

## Complete Documentation Suite

### **Quick Start**
- **[Identity Quick Reference](./IDENTITY-QUICK-REFERENCE.md)** - Common patterns, troubleshooting, and quick setup guide
- **[Main README](../README.md#multi-idp-authentication-system)** - Overview and basic integration

### **Comprehensive Guides**
- **[Identity System Documentation](./IDENTITY-SYSTEM.md)** - Complete guide with architecture, configuration, and usage
- **[Identity API Documentation](./IDENTITY-API.md)** - Detailed API reference with method signatures and examples

### **Implementation Guides**
- **[Configuration Guide](./IDENTITY-SYSTEM.md#configuration)** - Tenant configuration and IDP setup
- **[Micro-Frontend Integration](./IDENTITY-SYSTEM.md#micro-frontend-integration)** - Native Federation and cross-MFE setup
- **[Troubleshooting Guide](./IDENTITY-SYSTEM.md#troubleshooting)** - Common issues and solutions

## **Getting Started Path**

### For New Developers
1. **Start with**: [Identity Quick Reference](./IDENTITY-QUICK-REFERENCE.md) for immediate setup
2. **Then read**: [Identity System Documentation](./IDENTITY-SYSTEM.md) for comprehensive understanding
3. **Reference**: [Identity API Documentation](./IDENTITY-API.md) for detailed method usage

### For Experienced Developers
1. **Quick Setup**: [Identity Quick Reference](./IDENTITY-QUICK-REFERENCE.md) - Configuration templates and common patterns
2. **API Reference**: [Identity API Documentation](./IDENTITY-API.md) - Method signatures and TypeScript interfaces
3. **Advanced Topics**: [Identity System Documentation](./IDENTITY-SYSTEM.md) - Architecture and security considerations

## **Key Topics by Use Case**

###  **Basic Authentication**
- [Basic Usage](./IDENTITY-SYSTEM.md#usage) - Login, logout, user info
- [Authentication Status](./IDENTITY-API.md#session-information-methods) - Check auth state
- [Quick Patterns](./IDENTITY-QUICK-REFERENCE.md#common-usage-patterns) - Copy-paste examples

###  **Multi-IDP Setup**
- [Supported IDPs](./IDENTITY-SYSTEM.md#supported-identity-providers) - Provider comparison
- [Configuration](./IDENTITY-SYSTEM.md#configuration) - JSON setup for each IDP
- [Runtime Switching](./IDENTITY-QUICK-REFERENCE.md#basic-authentication) - Dynamic IDP changes

###  **Cookie vs Token Authentication**
- [Transport Comparison](./IDENTITY-QUICK-REFERENCE.md#transport-comparison) - Feature comparison table
- [Authentication Transports](./IDENTITY-SYSTEM.md#authentication-transports) - Detailed explanation
- [Transport-Aware Code](./IDENTITY-API.md#transport-and-configuration-methods) - Conditional logic

### **Micro-Frontend Architecture**
- [MFE Integration](./IDENTITY-SYSTEM.md#micro-frontend-integration) - Federation configuration
- [Cross-MFE Communication](./IDENTITY-SYSTEM.md#cross-mfe-communication) - BroadcastChannel usage
- [Remote Usage](./IDENTITY-QUICK-REFERENCE.md#remote-usage) - Access from remotes

### ️ **Route Protection**
- [Guards Setup](./IDENTITY-SYSTEM.md#guards-and-interceptors) - canMatch vs canActivate
- [Route Configuration](./IDENTITY-QUICK-REFERENCE.md#configure-routes) - Example route setup
- [Guard API](./IDENTITY-API.md#guard-functions) - Method details

### **HTTP Integration**
- [Interceptor Setup](./IDENTITY-SYSTEM.md#http-interceptor) - Automatic credential attachment
- [Interceptor API](./IDENTITY-API.md#interceptor) - Configuration options
- [Transport Behavior](./IDENTITY-QUICK-REFERENCE.md#transport-comparison) - Headers vs cookies

###  **Troubleshooting**
- [Common Issues](./IDENTITY-SYSTEM.md#troubleshooting) - Detailed problem solving
- [Quick Fixes](./IDENTITY-QUICK-REFERENCE.md#common-troubleshooting) - Common patterns
- [Debug Mode](./IDENTITY-SYSTEM.md#debug-mode) - Enable detailed logging

## **Find Information By**

### By Identity Provider
- **Okta/Auth0**: [Configuration](./IDENTITY-SYSTEM.md#configuration), [Quick Setup](./IDENTITY-QUICK-REFERENCE.md#oidc-transport-token-based)
- **Keycloak**: [Configuration](./IDENTITY-SYSTEM.md#configuration), [Provider Details](./IDENTITY-SYSTEM.md#supported-identity-providers)
- **Azure Entra**: [Dual Transport Setup](./IDENTITY-QUICK-REFERENCE.md#supported-idps), [Troubleshooting](./IDENTITY-SYSTEM.md#3-token-validation-failed)
- **Transmit Security**: [Custom Parameters](./IDENTITY-SYSTEM.md#configuration), [Consent Flow](./IDENTITY-API.md#loginopts-loginoptions-promisevoid)

### By Transport Type
- **OIDC/Token**: [Transport Details](./IDENTITY-SYSTEM.md#oidc-transport-oidc), [Token Methods](./IDENTITY-API.md#session-information-methods)
- **Cookie**: [Cookie Transport](./IDENTITY-SYSTEM.md#cookie-transport-cookie), [Cookie Methods](./IDENTITY-API.md#cookie-transport-methods)

### By Framework Integration
- **Angular Standalone**: [Installation](./IDENTITY-SYSTEM.md#installation), [Provider Setup](./IDENTITY-API.md#provider-functions)
- **Native Federation**: [MFE Setup](./IDENTITY-QUICK-REFERENCE.md#micro-frontend-setup), [Sharing Config](./IDENTITY-SYSTEM.md#native-federation-configuration)

## **Quick Navigation**

| Need | Go To |
|------|-------|
| **5-minute setup** | [Quick Reference](./IDENTITY-QUICK-REFERENCE.md) |
| **Complete guide** | [Identity System](./IDENTITY-SYSTEM.md) |
| **Method details** | [API Documentation](./IDENTITY-API.md) |
| **Fix an issue** | [Troubleshooting](./IDENTITY-SYSTEM.md#troubleshooting) |
| **Configure IDP** | [Configuration](./IDENTITY-SYSTEM.md#configuration) |
| **Setup MFE** | [MFE Integration](./IDENTITY-SYSTEM.md#micro-frontend-integration) |
| **Understand security** | [Security Considerations](./IDENTITY-SYSTEM.md#security-considerations) |

##  **Support Resources**

- **Issues**: Check [troubleshooting guides](./IDENTITY-SYSTEM.md#troubleshooting) first
- **Examples**: See [usage examples](./IDENTITY-SYSTEM.md#usage) and [quick patterns](./IDENTITY-QUICK-REFERENCE.md)
- **API Questions**: Reference [API documentation](./IDENTITY-API.md)
- **Architecture**: Review [system architecture](./IDENTITY-SYSTEM.md#architecture)

---

*This documentation covers the complete Multi-IDP Identity System with support for OIDC tokens and HttpOnly cookies across micro-frontend architectures.*
