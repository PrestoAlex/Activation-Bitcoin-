import { u256 } from 'as-bignum/assembly';

@final
export class BitcoinActivation {
    private activationCount: Map<string, u256> = new Map();
    private totalActivations: u256 = u256.Zero;
    private totalUsers: u256 = u256.Zero;

    constructor() {
        // Ініціалізація контракту
    }

    public activate(sender: string): void {
        // Перевіряємо чи це новий користувач
        const isNewUser = !this.activationCount.has(sender);
        
        if (isNewUser) {
            this.totalUsers = u256.add(this.totalUsers, u256.One);
            this.activationCount.set(sender, u256.One);
        } else {
            const currentCount = this.activationCount.get(sender) || u256.Zero;
            this.activationCount.set(sender, u256.add(currentCount, u256.One));
        }
        
        this.totalActivations = u256.add(this.totalActivations, u256.One);
    }

    public getActivationCount(wallet: string): u256 {
        if (!this.activationCount.has(wallet)) {
            return u256.Zero;
        }
        const count = this.activationCount.get(wallet);
        return count || u256.Zero;
    }

    public getTotalActivations(): u256 {
        return this.totalActivations;
    }

    public getTotalUsers(): u256 {
        return this.totalUsers;
    }

}
