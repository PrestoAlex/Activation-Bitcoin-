export class ContractManager {
    constructor() {
        this.contractAddress = 'opt1sqzfykcs7ft8p7u8090wwpya5at553w00gvejkkpz';
        this.network = 'testnet'; // or 'mainnet'
        this.mockData = {
            users: new Map(),
            totalActivations: 0,
            totalUsers: 0
        };
        this.loadMockData();
    }

    loadMockData() {
        const saved = localStorage.getItem('bitcoinActivationData');
        if (saved) {
            const data = JSON.parse(saved);
            this.mockData.users = new Map(data.users);
            this.mockData.totalActivations = data.totalActivations;
            this.mockData.totalUsers = data.totalUsers;
        }
    }

    saveMockData() {
        const data = {
            users: Array.from(this.mockData.users.entries()),
            totalActivations: this.mockData.totalActivations,
            totalUsers: this.mockData.totalUsers
        };
        localStorage.setItem('bitcoinActivationData', JSON.stringify(data));
    }

    async activate(address, walletProvider) {
        try {
            if (!address) {
                throw new Error('Invalid wallet address');
            }

            if (!walletProvider) {
                throw new Error('Wallet provider not available');
            }

            console.log('🔥 Створення Bitcoin транзакції активації...');

            // Створюємо дані для OP_NET транзакції
            const activationData = {
                method: 'activate',
                params: [],
                timestamp: Date.now()
            };

            console.log('📝 Дані транзакції:', activationData);

            // Для OP_NET потрібно створити транзакцію через sendBitcoin
            // Це відправить мінімальну кількість сатоші на адресу контракту
            // з вбудованими даними активації
            
            let txid = null;
            let signature = null;

            try {
                console.log('💰 Виклик методу activate() контракту...');
                console.log('� Адреса контракту:', this.contractAddress);
                
                // Спроба викликати контракт
                if (walletProvider.callContract) {
                    console.log('� Використовуємо callContract...');
                    txid = await walletProvider.callContract(
                        this.contractAddress,
                        'activate',
                        [address]
                    );
                    console.log('✅ Контракт викликано! TXID:', txid);
                } else if (walletProvider.sendBitcoin) {
                    // Відправка мінімальної суми на контракт
                    console.log('💸 Відправка транзакції на контракт...');
                    const amount = 546; // Мінімальна сума (dust limit)
                    txid = await walletProvider.sendBitcoin(this.contractAddress, amount);
                    console.log('✅ Транзакція відправлена! TXID:', txid);
                } else {
                    throw new Error('No contract interaction method available');
                }
            } catch (error) {
                // Fallback до підпису повідомлення
                console.log('⚠️ Не вдалося викликати контракт:', error.message);
                console.log('📝 Використовуємо підпис повідомлення як fallback...');
                const message = `OP_NET Activate: ${JSON.stringify(activationData)}`;
                signature = await walletProvider.signMessage(message);
                console.log('✅ Повідомлення підписано:', signature);
                console.log('ℹ️ Примітка: Це підпис повідомлення, не транзакція в блокчейні');
            }

            // Оновлюємо локальні дані
            const currentCount = this.mockData.users.get(address) || 0;
            const isNewUser = currentCount === 0;

            this.mockData.users.set(address, currentCount + 1);
            this.mockData.totalActivations++;
            
            if (isNewUser) {
                this.mockData.totalUsers++;
            }

            this.saveMockData();

            // Зберігаємо транзакцію
            this.saveTransaction({
                address,
                txid: txid || null,
                signature: signature || null,
                data: activationData,
                timestamp: Date.now(),
                activationNumber: currentCount + 1,
                network: this.network
            });

            return {
                success: true,
                activationCount: currentCount + 1,
                totalActivations: this.mockData.totalActivations,
                txid,
                signature,
                data: activationData
            };

        } catch (error) {
            console.error('❌ Помилка активації:', error);
            throw error;
        }
    }

    saveTransaction(tx) {
        const transactions = JSON.parse(localStorage.getItem('activationTransactions') || '[]');
        transactions.push(tx);
        localStorage.setItem('activationTransactions', JSON.stringify(transactions));
    }

    getTransactions(address) {
        const transactions = JSON.parse(localStorage.getItem('activationTransactions') || '[]');
        if (address) {
            return transactions.filter(tx => tx.address === address);
        }
        return transactions;
    }

    async getUserStats(address) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const activations = this.mockData.users.get(address) || 0;
                let status = 'Bitcoin Activator';
                
                if (activations >= 100) {
                    status = 'Bitcoin Legend 🔥';
                } else if (activations >= 50) {
                    status = 'Bitcoin Master ⚡';
                } else if (activations >= 20) {
                    status = 'Bitcoin Pro 💎';
                } else if (activations >= 10) {
                    status = 'Bitcoin Enthusiast 🚀';
                }

                resolve({
                    activations,
                    status
                });
            }, 300);
        });
    }

    async getGlobalStats() {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    totalActivations: this.mockData.totalActivations,
                    totalUsers: this.mockData.totalUsers
                });
            }, 300);
        });
    }

    async getLeaderboard() {
        return new Promise((resolve) => {
            setTimeout(() => {
                const leaderboard = Array.from(this.mockData.users.entries())
                    .map(([address, count]) => ({ address, count }))
                    .sort((a, b) => b.count - a.count)
                    .slice(0, 10);

                resolve(leaderboard);
            }, 300);
        });
    }

    async fetchLiveDataFromOpscan() {
        try {
            const response = await fetch('https://opscan.org/api/transactions?network=op_testnet&limit=100');
            const data = await response.json();
            
            if (data && data.transactions) {
                const activationTxs = data.transactions.filter(tx => 
                    tx.method === 'activate' || tx.data?.includes('activate')
                );

                const addressCounts = new Map();
                activationTxs.forEach(tx => {
                    const addr = tx.from;
                    addressCounts.set(addr, (addressCounts.get(addr) || 0) + 1);
                });

                return {
                    totalActivations: activationTxs.length,
                    totalUsers: addressCounts.size,
                    leaderboard: Array.from(addressCounts.entries())
                        .map(([address, count]) => ({ address, count }))
                        .sort((a, b) => b.count - a.count)
                        .slice(0, 10)
                };
            }
        } catch (error) {
            console.error('Failed to fetch live data from Opscan:', error);
        }
        
        return null;
    }
}
