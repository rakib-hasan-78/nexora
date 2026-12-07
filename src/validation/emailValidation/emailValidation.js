
const emailValidation = (email) => {

    // Email value
    const value = (email ?? '').trim().toLowerCase();

    // Username regex
    const usernameRegex = /^[a-zA-Z][a-zA-Z0-9._+-]*$/;

    // Allowed email providers
    const domainRegex = /^(gmail|hotmail|outlook|icloud|yahoo)$/i;

    // Empty validation
    if (!value)
        return {
            success: false,
            error: 'Please enter your email address!'
        };

    // Split email
    const parts = value.split('@');
    const [username, domain] = parts;

    // @ validation
    if (!value.includes('@'))
        return {
            success: false,
            error: '@ is missing!'
        };

    // Multiple @ validation
    if (parts.length !== 2)
        return {
            success: false,
            error: 'Email must contain exactly one @ symbol!'
        };

    // =========================
    // USERNAME VALIDATION
    // =========================

    // Username existence
    if (!username)
        return {
            success: false,
            error: 'Username is required before @!'
        };

    // Username must start with a letter
    if (!/^[a-zA-Z]/.test(username))
        return {
            success: false,
            error: 'Username must start with a letter!'
        };

    // Username length
    if (username.length < 3)
        return {
            success: false,
            error: 'Username must contain at least 3 characters!'
        };

    // Username allowed characters
    if (!usernameRegex.test(username))
        return {
            success: false,
            error: 'Only letters, numbers, dots, underscores, plus signs and hyphens are allowed in your username!'
        };

    // =========================
    // DOMAIN VALIDATION
    // =========================

    // Domain existence
    if (!domain)
        return {
            success: false,
            error: 'Email must have a domain address!'
        };

    // Split domain
    const domainParts = domain.split('.');
    const [provider, extension, ...extra] = domainParts;

    // Provider validation
    if (!domainRegex.test(provider))
        return {
            success: false,
            error: 'Only Gmail, Hotmail, Outlook, iCloud and Yahoo are allowed!'
        };

    // Extension existence
    if (!extension)
        return {
            success: false,
            error: 'A dot (.) and domain extension are required after the provider!'
        };

    // Extension validation
    if (extension !== 'com')
        return {
            success: false,
            error: 'Only (.com) domain extensions are allowed!'
        };

    // Extra characters after .com
    if (extra.length > 0)
        return {
            success: false,
            error: 'Nothing is allowed after .com!'
        };

    // Successful validation
    return {
        success: true,
        error: ''
    };

};

export default emailValidation;
