import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  SafeAreaView,
  Platform,
  Modal,
  Dimensions,
  Animated,
} from 'react-native';

const { width, height } = Dimensions.get('window');

const ADMIN_DATA = {
  stats: [
    {
      id: 1,
      title: 'Monthly Revenue',
      value: '$42,850.00',
      change: '+12.5%',
      icon: '💰',
    },
    {
      id: 2,
      title: 'New Signups',
      value: '1,240',
      change: '+48 today',
      icon: '👥',
    },
    {
      id: 3,
      title: 'Live Attendance',
      value: '342 / 400',
      change: '88% Capacity',
      icon: '⚡',
    },
  ],
  members: [
    {
      id: 1,
      name: 'Marcus Thorne',
      email: 'm.thorne@kinetic.fit',
      plan: 'ELITE PERFORMANCE',
      status: 'ACTIVE',
      lastCheckIn: 'Today, 08:45 AM',
      avatar: '🏃',
    },
    {
      id: 2,
      name: 'Elena Rodriguez',
      email: 'e.rodriquez@kinetic.fit',
      plan: 'STANDARD HUB',
      status: 'EXPIRED',
      lastCheckIn: '2 days ago',
      avatar: '👩',
    },
    {
      id: 3,
      name: 'Julian Smith',
      email: 'j.smith@kinetic.fit',
      plan: 'ELITE PERFORMANCE',
      status: 'ACTIVE',
      lastCheckIn: 'Yesterday, 06:12 PM',
      avatar: '👨',
    },
  ],
  activities: [
    {
      id: 1,
      name: 'Dave Miller',
      activity: 'checked in',
      location: 'MAIN LOBBY',
      time: '23HRS AGO',
      icon: '⭕',
    },
    {
      id: 2,
      name: 'Sarah Chen',
      activity: 'completed workout',
      location: 'POWER RACK',
      time: '11MINS AGO',
      icon: '✅',
    },
    {
      id: 3,
      activity: 'New Subscription processed',
      location: 'STRIPE',
      time: '45MINS AGO',
      icon: '📊',
    },
    {
      id: 4,
      activity: 'Equipment Alert: Treadmill #4',
      location: 'CARDIO ZONE',
      time: '1 HOUR AGO',
      icon: '⚠️',
    },
  ],
  menuItems: [
    { id: 1, label: 'Dashboard', icon: '📊' },
    { id: 2, label: 'Equipment', icon: '⚡' },
    { id: 3, label: 'Finances', icon: '💰' },
    { id: 4, label: 'Members', icon: '👥' },
    { id: 5, label: 'Schedule', icon: '📅' },
    { id: 7, label: 'Staff', icon: '👔' },
  ],
};

const Admin = ({ navigation }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedMenu, setSelectedMenu] = useState('Dashboard');
  const sidebarAnimation = useRef(new Animated.Value(-300)).current;
  const isMobile = Platform.OS !== 'web' || width < 768;

  useEffect(() => {
    Animated.timing(sidebarAnimation, {
      toValue: sidebarOpen ? 0 : -300,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [sidebarOpen]);

  const handleMenuPress = (menuItem) => {
    setSelectedMenu(menuItem);
    if (isMobile) setSidebarOpen(false);
    
    if (menuItem === 'Members' && selectedMenu !== 'Members') {
      navigation?.replace('Members');
    }
  };

  const handleQuickCheckIn = () => {
    alert('Quick Check-In Mode Activated');
  };

  const handleLearnMore = () => {
    alert('Learn More about KIN-TECH PRO');
  };

  const handleLogout = () => {
    navigation?.replace('Login');
  };

  const renderMenuItem = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.menuItem,
        selectedMenu === item.label && styles.menuItemActive,
      ]}
      onPress={() => handleMenuPress(item.label)}
      activeOpacity={0.7}
    >
      <Text style={styles.menuIcon}>{item.icon}</Text>
      <Text
        style={[
          styles.menuLabel,
          selectedMenu === item.label && styles.menuLabelActive,
        ]}
      >
        {item.label}
      </Text>
    </TouchableOpacity>
  );

  const renderStatCard = ({ item }) => (
    <View style={styles.statCard}>
      <Text style={styles.statIcon}>{item.icon}</Text>
      <Text style={styles.statTitle}>{item.title}</Text>
      <Text style={styles.statValue}>{item.value}</Text>
      <Text style={styles.statChange}>{item.change}</Text>
    </View>
  );

  const renderMember = ({ item }) => (
    <View style={styles.memberRow}>
      <View style={styles.memberCell}>
        <Text style={styles.memberAvatar}>{item.avatar}</Text>
        <View>
          <Text style={styles.memberName}>{item.name}</Text>
          <Text style={styles.memberEmail}>{item.email}</Text>
        </View>
      </View>
      {!isMobile && (
        <>
          <View style={styles.memberCell}>
            <Text style={styles.memberPlan}>{item.plan}</Text>
          </View>
          <View style={styles.memberCell}>
            <View
              style={[
                styles.statusBadge,
                item.status === 'ACTIVE'
                  ? styles.statusActive
                  : styles.statusExpired,
              ]}
            >
              <Text style={styles.statusText}>{item.status}</Text>
            </View>
          </View>
          <View style={styles.memberCell}>
            <Text style={styles.memberCheckIn}>{item.lastCheckIn}</Text>
          </View>
        </>
      )}
    </View>
  );

  const renderActivity = ({ item }) => (
    <TouchableOpacity style={styles.activityItem} activeOpacity={0.7}>
      <Text style={styles.activityIcon}>{item.icon}</Text>
      <View style={styles.activityContent}>
        <Text style={styles.activityText}>
          {item.name && <Text style={styles.activityName}>{item.name}</Text>}
          {item.name && ' '}
          {item.activity}
        </Text>
        <Text style={styles.activityMeta}>
          {item.time} • {item.location}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Mobile Sidebar Modal */}
      <Modal
        visible={sidebarOpen && isMobile}
        transparent
        animationType="fade"
        onRequestClose={() => setSidebarOpen(false)}
      >
        <View style={styles.modalOverlay}>
          <TouchableOpacity
            style={styles.overlayTouchable}
            onPress={() => setSidebarOpen(false)}
            activeOpacity={0}
          />
          <Animated.View style={[styles.mobileSidebar, { transform: [{ translateX: sidebarAnimation }] }]}>
            <View style={styles.mobileHeader}>
              <Text style={styles.sidebarLogoText}>UniVerse</Text>
              <TouchableOpacity
                style={styles.closeBtn}
                onPress={() => setSidebarOpen(false)}
                activeOpacity={0.7}
              >
                <Text style={styles.closeBtnText}>✕</Text>
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.menu} showsVerticalScrollIndicator={false}>
              <FlatList
                data={ADMIN_DATA.menuItems}
                renderItem={renderMenuItem}
                keyExtractor={(item) => item.id.toString()}
                scrollEnabled={false}
              />
            </ScrollView>

            <View style={styles.bottomSectionMobile}>
              <View style={styles.profileSection}>
                <Text style={styles.profileAvatar}>👤</Text>
                <View style={styles.profileInfo}>
                  <Text style={styles.profileName}>Admin User</Text>
                  <Text style={styles.profileRole}>Manager</Text>
                </View>
              </View>
              <TouchableOpacity
                style={styles.logoutBtnMobile}
                onPress={handleLogout}
                activeOpacity={0.7}
              >
                <Text style={styles.logoutText}>🚪</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        </View>
      </Modal>

      <View style={styles.mainContent}>
        {/* Desktop Sidebar */}
        {!isMobile && (
          <View style={styles.sidebar}>
            <View style={styles.logo}>
              <Text style={styles.logoText}>UniVerse</Text>
              <Text style={styles.logoSubtext}>Elite Performance Hub</Text>
            </View>

            <ScrollView style={styles.menu} showsVerticalScrollIndicator={false}>
              <FlatList
                data={ADMIN_DATA.menuItems}
                renderItem={renderMenuItem}
                keyExtractor={(item) => item.id.toString()}
                scrollEnabled={false}
              />
            </ScrollView>

            <View style={styles.bottomSection}>
              <View style={styles.profileSection}>
                <Text style={styles.profileAvatar}>👤</Text>
                <View style={styles.profileInfo}>
                  <Text style={styles.profileName}>Admin User</Text>
                  <Text style={styles.profileRole}>Manager</Text>
                </View>
              </View>
              <TouchableOpacity
                style={styles.logoutBtn}
                onPress={handleLogout}
                activeOpacity={0.7}
              >
                <Text style={styles.logoutText}>🚪</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Main Content */}
        <View style={styles.content}>
          {/* Mobile Header with Hamburger */}
          {isMobile && (
            <View style={styles.mobileTopBar}>
              <TouchableOpacity
                style={styles.hamburgerBtn}
                onPress={() => setSidebarOpen(true)}
                activeOpacity={0.7}
              >
                <Text style={styles.hamburgerIcon}>☰</Text>
              </TouchableOpacity>
              <Text style={styles.topBarTitle}>Dashboard</Text>
              <View style={styles.topBarSpacer} />
            </View>
          )}

          <ScrollView showsVerticalScrollIndicator={false}>
            {/* Page Header */}
            <View style={styles.pageHeader}>
              <View>
                <Text style={styles.pageTitle}>Dashboard Overview</Text>
                <Text style={styles.pageSubtitle}>PERFORMANCE INTELLIGENCE</Text>
              </View>
              {!isMobile && (
                <TouchableOpacity style={styles.dateFilter} activeOpacity={0.7}>
                  <Text style={styles.dateFilterText}>📅 Oct 12 - Oct 19, 2023</Text>
                </TouchableOpacity>
              )}
            </View>

            {/* Stats Cards */}
            <View style={[styles.statsGrid, isMobile && styles.statsGridMobile]}>
              <FlatList
                data={ADMIN_DATA.stats}
                renderItem={renderStatCard}
                keyExtractor={(item) => item.id.toString()}
                scrollEnabled={false}
                numColumns={isMobile ? 1 : 3}
              />
            </View>

            {/* Recent Member Activity Section */}
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Recent Member Activity</Text>
                <TouchableOpacity activeOpacity={0.7}>
                  <Text style={styles.viewAllLink}>VIEW ALL MEMBERS</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.memberTable}>
                {!isMobile && (
                  <View style={styles.tableHeader}>
                    <Text style={styles.columnHeader}>MEMBER</Text>
                    <Text style={styles.columnHeader}>PLAN</Text>
                    <Text style={styles.columnHeader}>STATUS</Text>
                    <Text style={styles.columnHeader}>LAST CHECK-IN</Text>
                  </View>
                )}

                <FlatList
                  data={ADMIN_DATA.members}
                  renderItem={renderMember}
                  keyExtractor={(item) => item.id.toString()}
                  scrollEnabled={false}
                />
              </View>
            </View>

            {/* Live Feed Section */}
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Live Feed</Text>
                <View style={styles.liveIndicator}>
                  <View style={styles.liveDot} />
                  <Text style={styles.liveText}>LIVE</Text>
                </View>
              </View>

              <FlatList
                data={ADMIN_DATA.activities}
                renderItem={renderActivity}
                keyExtractor={(item) => item.id.toString()}
                scrollEnabled={false}
              />

              {/* Upgrade Card */}
              <View style={styles.upgradeCard}>
                <Text style={styles.upgradeTitle}>KIN-TECH PRO</Text>
                <Text style={styles.upgradeSubtitle}>Advanced Analytics</Text>
                <Text style={styles.upgradeText}>
                  Upgrade to real-time bio-metric tracking for your elite performance members.
                </Text>
                <TouchableOpacity
                  style={styles.learnMoreBtn}
                  onPress={handleLearnMore}
                  activeOpacity={0.8}
                >
                  <Text style={styles.learnMoreText}>LEARN MORE</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Quick Check-In Button */}
            {!isMobile && (
              <TouchableOpacity
                style={styles.quickCheckInBtn}
                onPress={handleQuickCheckIn}
                activeOpacity={0.8}
              >
                <Text style={styles.quickCheckInIcon}>🎯</Text>
                <Text style={styles.quickCheckInText}>QUICK CHECK-IN</Text>
              </TouchableOpacity>
            )}

            <View style={styles.spacing} />
          </ScrollView>
        </View>

        {/* Floating Action Button */}
        <TouchableOpacity
          style={styles.fab}
          onPress={handleQuickCheckIn}
          activeOpacity={0.7}
        >
          <Text style={styles.fabIcon}>+</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f1419',
  },
  mainContent: {
    flex: 1,
    flexDirection: 'row',
  },
  sidebar: {
    width: 220,
    backgroundColor: '#1a2332',
    paddingTop: 20,
    paddingBottom: 20,
    borderRightWidth: 1,
    borderRightColor: '#2a3548',
  },
  logo: {
    paddingHorizontal: 16,
    marginBottom: 30,
    borderBottomColor: '#00D9FF',
    borderBottomWidth: 2,
    paddingBottom: 15,
  },
  logoText: {
    color: '#00D9FF',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 1,
  },
  logoSubtext: {
    color: '#888',
    fontSize: 10,
    marginTop: 4,
    letterSpacing: 0.5,
  },
  menu: {
    flex: 1,
    paddingHorizontal: 10,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  menuItemActive: {
    backgroundColor: '#00D9FF',
  },
  menuIcon: {
    fontSize: 18,
    marginRight: 12,
  },
  menuLabel: {
    color: '#999',
    fontSize: 13,
    fontWeight: '500',
  },
  menuLabelActive: {
    color: '#0f1419',
    fontWeight: '600',
  },
  logoutBtn: {
    marginHorizontal: 10,
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#EF4444',
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#2a3548',
    paddingTop: 20,
  },
  bottomSection: {
    flexDirection: 'row',
    paddingHorizontal: 10,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#2a3548',
    alignItems: 'center',
    gap: 10,
  },
  bottomSectionMobile: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderTopWidth: 1,
    borderTopColor: '#2a3548',
    alignItems: 'center',
    gap: 10,
  },
  profileSection: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#242d3d',
    borderRadius: 8,
  },
  profileAvatar: {
    fontSize: 20,
    marginRight: 10,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '600',
  },
  profileRole: {
    color: '#00D9FF',
    fontSize: 10,
    marginTop: 2,
  },
  logoutBtn: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: '#EF4444',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutBtnMobile: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: '#EF4444',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '700',
  },
  content: {
    flex: 1,
    backgroundColor: '#0f1419',
    paddingHorizontal: Platform.select({ web: 30, default: 16 }),
    paddingTop: Platform.select({ web: 20, default: 0 }),
  },
  mobileTopBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 0,
    marginBottom: 15,
  },
  hamburgerBtn: {
    padding: 8,
    marginRight: 12,
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: 'rgba(0, 217, 255, 0.1)',
  },
  hamburgerIcon: {
    fontSize: 24,
    color: '#00D9FF',
    fontWeight: 'bold',
  },
  topBarTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: '700',
    color: '#FFF',
    textAlign: 'center',
  },
  topBarSpacer: {
    width: 44,
  },
  mobileSidebar: {
    width: 280,
    backgroundColor: '#1a2332',
    paddingTop: 10,
    paddingBottom: 20,
    height: '100%',
    zIndex: 1000,
  },
  mobileHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomColor: '#00D9FF',
    borderBottomWidth: 1,
    marginBottom: 10,
  },
  sidebarLogoText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#00D9FF',
    letterSpacing: 1,
  },
  closeBtn: {
    padding: 8,
    borderRadius: 6,
    backgroundColor: '#00D9FF',
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeBtnText: {
    fontSize: 20,
    color: '#0f1419',
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'flex-start',
  },
  pageHeader: {
    marginBottom: 25,
    marginTop: Platform.select({ web: 0, default: 10 }),
    flexDirection: Platform.select({ web: 'row', default: 'column' }),
    justifyContent: 'space-between',
    alignItems: Platform.select({ web: 'center', default: 'flex-start' }),
  },
  pageTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: '#FFF',
    marginBottom: 5,
  },
  pageSubtitle: {
    fontSize: 12,
    color: '#888',
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  dateFilter: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#1a2332',
    borderRadius: 8,
    borderColor: '#00D9FF',
    borderWidth: 1,
  },
  dateFilterText: {
    color: '#00D9FF',
    fontSize: 12,
    fontWeight: '600',
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
    gap: 15,
  },
  statsGridMobile: {
    flexDirection: 'column',
  },
  statCard: {
    flex: 1,
    backgroundColor: '#1a2332',
    padding: 20,
    borderRadius: 12,
    borderTopWidth: 3,
    borderTopColor: '#00D9FF',
    marginBottom: 12,
  },
  statIcon: {
    fontSize: 24,
    marginBottom: 10,
  },
  statTitle: {
    fontSize: 12,
    color: '#888',
    letterSpacing: 1,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  statValue: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFF',
    marginBottom: 8,
  },
  statChange: {
    fontSize: 12,
    color: '#4ADE80',
    fontWeight: '600',
  },
  section: {
    marginBottom: 30,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFF',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  viewAllLink: {
    fontSize: 11,
    color: '#00D9FF',
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
  liveIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#00D9FF',
  },
  liveText: {
    fontSize: 10,
    color: '#00D9FF',
    fontWeight: '700',
  },
  memberTable: {
    backgroundColor: '#1a2332',
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#2a3548',
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#242d3d',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#2a3548',
  },
  columnHeader: {
    flex: 1,
    fontSize: 10,
    fontWeight: '700',
    color: '#00D9FF',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  memberRow: {
    flexDirection: 'row',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#2a3548',
    alignItems: 'center',
  },
  memberCell: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  memberAvatar: {
    fontSize: 24,
    marginRight: 12,
  },
  memberName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FFF',
  },
  memberEmail: {
    fontSize: 11,
    color: '#888',
    marginTop: 2,
  },
  memberPlan: {
    fontSize: 11,
    color: '#00D9FF',
    fontWeight: '600',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
  },
  statusActive: {
    backgroundColor: 'rgba(76, 175, 80, 0.2)',
  },
  statusExpired: {
    backgroundColor: 'rgba(239, 68, 68, 0.2)',
  },
  statusText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#4ADE80',
  },
  memberCheckIn: {
    fontSize: 11,
    color: '#888',
  },
  activityItem: {
    flexDirection: 'row',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#2a3548',
    alignItems: 'flex-start',
  },
  activityIcon: {
    fontSize: 20,
    marginRight: 12,
    marginTop: 2,
  },
  activityContent: {
    flex: 1,
  },
  activityText: {
    fontSize: 13,
    color: '#FFF',
    fontWeight: '500',
  },
  activityName: {
    fontWeight: '700',
  },
  activityMeta: {
    fontSize: 11,
    color: '#888',
    marginTop: 4,
  },
  upgradeCard: {
    backgroundColor: '#1a2332',
    borderRadius: 12,
    padding: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#00D9FF',
    marginTop: 20,
    marginBottom: 20,
  },
  upgradeTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#00D9FF',
    marginBottom: 4,
    letterSpacing: 1,
  },
  upgradeSubtitle: {
    fontSize: 10,
    color: '#888',
    marginBottom: 10,
  },
  upgradeText: {
    fontSize: 12,
    color: '#CCC',
    lineHeight: 18,
    marginBottom: 16,
  },
  learnMoreBtn: {
    backgroundColor: '#00D9FF',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  learnMoreText: {
    color: '#0f1419',
    fontWeight: '800',
    fontSize: 11,
    letterSpacing: 1,
  },
  quickCheckInBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#00D9FF',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginBottom: 20,
  },
  quickCheckInIcon: {
    fontSize: 18,
    marginRight: 10,
  },
  quickCheckInText: {
    color: '#0f1419',
    fontWeight: '800',
    fontSize: 12,
    letterSpacing: 1,
  },
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#00D9FF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#00D9FF',
    shadowOpacity: 0.8,
    shadowRadius: 10,
    elevation: 10,
  },
  fabIcon: {
    fontSize: 28,
    fontWeight: '800',
    color: '#0f1419',
  },
  spacing: {
    height: 30,
  },
  overlayTouchable: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 999,
  },
});

export default Admin;
