/**
 * Authentication Configuration
 * 
 * This file contains admin credentials for the application.
 * 
 * CURRENT (MVP): Simple email/password stored in config
 * FUTURE: Will migrate to Firebase Authentication with:
 *   - Email/Password login
 *   - Google Sign-In  
 *   - Role-based access control via Firestore
 * 
 * In production, credentials should be validated server-side.
 */

export interface AdminUser {
    email: string;
    password: string;
    name: string;
    role: 'admin' | 'editor';
}

// Admin users list - can be extended with multiple admins
export const ADMIN_USERS: AdminUser[] = [
    {
        email: 'nithi@gmail.com',
        password: '123456',
        name: 'Nithi',
        role: 'admin'
    }
];

/**
 * Validates admin credentials
 * @param email - User email
 * @param password - User password
 * @returns AdminUser if valid, null if invalid
 */
export const validateAdminCredentials = (email: string, password: string): AdminUser | null => {
    const user = ADMIN_USERS.find(
        admin => admin.email === email && admin.password === password
    );
    return user || null;
};

/**
 * Check if a user is authorized
 * @param email - User email to check
 * @returns boolean
 */
export const isAuthorizedAdmin = (email: string): boolean => {
    return ADMIN_USERS.some(admin => admin.email === email);
};
