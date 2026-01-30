import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

interface Expense {
  id: number;
  desc: string;
  amount: number;
  date: string;
}

const PersonalBudgetApp = () => {
  const [income, setIncome] = useState<number>(0);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [balance, setBalance] = useState(0);

  // Load data from LocalStorage on mount
  useEffect(() => {
    const savedIncome = localStorage.getItem('@budget_income');
    const savedExpenses = localStorage.getItem('@budget_expenses');
    if (savedIncome) setIncome(parseFloat(savedIncome));
    if (savedExpenses) setExpenses(JSON.parse(savedExpenses));
  }, []);

  // Save data and calculate balance
  useEffect(() => {
    const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);
    setBalance(income - totalExpenses);
    
    localStorage.setItem('@budget_income', income.toString());
    localStorage.setItem('@budget_expenses', JSON.stringify(expenses));
  }, [income, expenses]);

  const addExpense = () => {
    if (description && amount) {
      const newExpense = { 
        id: Date.now(), 
        desc: description, 
        amount: parseFloat(amount),
        date: new Date().toLocaleDateString()
      };
      setExpenses([newExpense, ...expenses]);
      setDescription('');
      setAmount('');
    }
  };

  const deleteExpense = (id: number) => {
    setExpenses(expenses.filter(e => e.id !== id));
  };

  return (
    <View style={styles.pageWrapper}>
      <View style={styles.dashboardCard}>
        
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Finance Dashboard</Text>
          <View style={[styles.statusPill, { backgroundColor: balance >= 0 ? '#DCFCE7' : '#FEE2E2' }]}>
            <Text style={{ color: balance >= 0 ? '#166534' : '#991B1B', fontWeight: 'bold' }}>
              {balance >= 0 ? 'In Surplus' : 'Overbudget'}
            </Text>
          </View>
        </View>

        <View style={styles.mainLayout}>
          
          {/* Left Column: Inputs & Stats */}
          <View style={styles.leftCol}>
            <View style={styles.summaryBox}>
              <Text style={styles.label}>Monthly Income</Text>
              <TextInput
                style={styles.incomeInput}
                placeholder="₦ 0.00"
                keyboardType="numeric"
                value={income === 0 ? "" : income.toString()}
                onChangeText={(text) => setIncome(parseFloat(text) || 0)}
              />
              <View style={styles.balanceCard}>
                <Text style={styles.balanceLabel}>Remaining Balance</Text>
                <Text style={[styles.balanceAmount, { color: balance < 0 ? '#EF4444' : '#10B981' }]}>
                  ₦{balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </Text>
              </View>
            </View>

            <View style={styles.form}>
              <Text style={styles.sectionTitle}>Add New Expense</Text>
              <TextInput
                style={styles.input}
                placeholder="What did you buy?"
                value={description}
                onChangeText={setDescription}
              />
              <TextInput
                style={styles.input}
                placeholder="Amount (₦)"
                keyboardType="numeric"
                value={amount}
                onChangeText={setAmount}
              />
              <TouchableOpacity style={styles.addBtn} onPress={addExpense}>
                <Text style={styles.addBtnText}>Log Expense</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Right Column: Transaction History */}
          <View style={styles.rightCol}>
            <Text style={styles.sectionTitle}>Transaction History</Text>
            {expenses.length === 0 ? (
              <View style={styles.emptyState}>
                <Text style={styles.emptyText}>No expenses logged yet.</Text>
              </View>
            ) : (
              <FlatList
                data={expenses}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                  <View style={styles.expenseItem}>
                    <View>
                      <Text style={styles.itemDesc}>{item.desc}</Text>
                      <Text style={styles.itemDate}>{item.date}</Text>
                    </View>
                    <View style={styles.itemRight}>
                      <Text style={styles.itemAmount}>- ₦{item.amount.toFixed(2)}</Text>
                      <TouchableOpacity onPress={() => deleteExpense(item.id)}>
                        <Text style={styles.deleteText}>Delete</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                )}
                showsVerticalScrollIndicator={false}
              />
            )}
          </View>

        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  pageWrapper: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  dashboardCard: {
    width: '100%',
    maxWidth: 900,
    height: 650,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 30,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0F172A',
  },
  statusPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  mainLayout: {
    flex: 1,
    flexDirection: 'row',
  },
  leftCol: {
    flex: 1,
    padding: 30,
    borderRightWidth: 1,
    borderRightColor: '#F1F5F9',
    backgroundColor: '#FBFCFE',
  },
  rightCol: {
    flex: 1.2,
    padding: 30,
  },
  label: {
    fontSize: 12,
    color: '#64748B',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#334155',
    marginBottom: 15,
  },
  incomeInput: {
    fontSize: 32,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 20,
    padding: 0,
  },
  balanceCard: {
    backgroundColor: '#F8FAFC',
    padding: 20,
    borderRadius: 16,
    marginBottom: 30,
  },
  balanceLabel: {
    fontSize: 13,
    color: '#64748B',
    marginBottom: 5,
  },
  balanceAmount: {
    fontSize: 28,
    fontWeight: '800',
  },
  input: {
    height: 50,
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    paddingHorizontal: 15,
    marginBottom: 12,
    fontSize: 15,
  },
  addBtn: {
    backgroundColor: '#0F172A',
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  addBtnText: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 16,
  },
  expenseItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  itemDesc: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1E293B',
  },
  itemDate: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 2,
  },
  itemRight: {
    alignItems: 'flex-end',
  },
  itemAmount: {
    fontSize: 15,
    fontWeight: '700',
    color: '#334155',
  },
  deleteText: {
    fontSize: 11,
    color: '#EF4444',
    marginTop: 4,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    color: '#94A3B8',
    fontSize: 14,
  },
});

export default PersonalBudgetApp;