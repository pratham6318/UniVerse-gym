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
  TextInput,
  Dimensions,
  Animated,
} from 'react-native';

const { width, height } = Dimensions.get('window');

const MEMBERS_DATA = {
  members: [
    {
      id: 1,
      name: 'John Doe',
      memberId: '#MA-8021',
      status: 'Active',
      membershipType: 'Elite Performance',
      billing: 'Annual Billing',
      lastVisit: 'Today, 09:45 AM',
      avatar: '👨',
    },
    {
      id: 2,
      name: 'Sarah Chen',
      memberId: '#MA-8034',
      status: 'Expired',
      membershipType: 'Standard Monthly',
      billing: 'Monthly Billing',
      lastVisit: '4 days ago',
      avatar: '👩',
    },
    {
      id: 3,
      name: 'Marcus Bell',
      memberId: '#MA-8045',
      status: 'Active',
      membershipType: 'Founding Member',
      billing: 'Lifetime Access',
      lastVisit: 'Yesterday, 05:12 PM',
      avatar: '👨',
    },
    {
      id: 4,
      name: 'Elena Vance',
      memberId: '#MA-8088',
      status: 'Active',
      membershipType: 'Standard Monthly',
      billing: 'Monthly Billing',
      lastVisit: '2 hours ago',
      avatar: '👩',
    },
    {
      id: 5,
      name: 'Alex Martinez',
      memberId: '#MA-8102',
      status: 'Active',
      membershipType: 'Elite Performance',
      billing: 'Annual Billing',
      lastVisit: '30 minutes ago',
      avatar: '👨',
    },
    {
      id: 6,
      name: 'Jessica Wallace',
      memberId: '#MA-8156',
      status: 'Active',
      membershipType: 'Standard Monthly',
      billing: 'Monthly Billing',
      lastVisit: '1 hour ago',
      avatar: '👩',
    },
  ],
  stats: [
    {
      id: 1,
      title: 'Active Check-Ins',
      value: '42',
      change: '+12% from average morning',
      icon: '✅',
    },
    {
      id: 2,
      title: 'Pending Renewals',
      value: '18',
      change: 'Require immediate billing action',
      icon: '🔔',
    },
    {
      id: 3,
      title: 'New Members (Monthly)',
      value: '124',
      change: 'On track to exceed Q3 goal',
      icon: '👥',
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

const Members = ({ navigation }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedMenu, setSelectedMenu] = useState('Members');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const sidebarAnimation = useRef(new Animated.Value(-300)).current;
  const isMobile = Platform.OS !== 'web' || width < 768;
  const itemsPerPage = 10;

  useEffect(() => {
    Animated.timing(sidebarAnimation, {
      toValue: sidebarOpen ? 0 : -300,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [sidebarOpen]);

  const filteredMembers = MEMBERS_DATA.members.filter((member) =>
    member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    member.memberId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const paginatedMembers = filteredMembers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const totalPages = Math.ceil(filteredMembers.length / itemsPerPage);

  const handleMenuPress = (menuItem) => {
    if (menuItem === 'Dashboard' && selectedMenu !== 'Dashboard') {
      navigation?.replace('Admin');
    }
    setSelectedMenu(menuItem);
    if (isMobile) setSidebarOpen(false);
  };

  const handleAddMember = () => {
    alert('Add New Member Feature Coming Soon');
  };

  const handleEditMember = (member) => {
    alert(`Edit ${member.name}`);
  };

  const handleDeleteMember = (member) => {
    alert(`Delete ${member.name}`);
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
      <Text style={styles.statValue}>{item.value}</Text>
      <Text style={styles.statTitle}>{item.title}</Text>
      <Text style={styles.statChange}>{item.change}</Text>
    </View>
  );

  const renderMemberRow = ({ item, index }) => (
    <View
      style={[
        styles.memberRow,
        index % 2 === 0 && styles.memberRowAlternate,
      ]}
    >
      <View style={styles.memberNameCell}>
        <Text style={styles.memberAvatar}>{item.avatar}</Text>
        <View>
          <Text style={styles.memberName}>{item.name}</Text>
          <Text style={styles.memberId}>ID: {item.memberId}</Text>
        </View>
      </View>

      {!isMobile && (
        <>
          <View style={styles.memberCell}>
            <View
              style={[
                styles.statusBadge,
                item.status === 'Active'
                  ? styles.statusActive
                  : styles.statusExpired,
              ]}
            >
              <Text style={styles.statusText}>{item.status}</Text>
            </View>
          </View>

          <View style={styles.memberCell}>
            <Text style={styles.membershipText}>{item.membershipType}</Text>
            <Text style={styles.billingText}>{item.billing}</Text>
          </View>

          <View style={styles.memberCell}>
            <Text style={styles.lastVisitText}>{item.lastVisit}</Text>
          </View>

          <View style={styles.actionsCell}>
            <TouchableOpacity
              style={styles.actionBtn}
              onPress={() => handleEditMember(item)}
              activeOpacity={0.7}
            >
              <Text style={styles.actionIcon}>✏️</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.actionBtn}
              onPress={() => handleDeleteMember(item)}
              activeOpacity={0.7}
            >
              <Text style={styles.actionIcon}>📧</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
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
                data={MEMBERS_DATA.menuItems}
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
                data={MEMBERS_DATA.menuItems}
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
              <Text style={styles.topBarTitle}>Members</Text>
              <View style={styles.notificationIcon}>
                <Text>🔔</Text>
              </View>
            </View>
          )}

          <ScrollView showsVerticalScrollIndicator={false}>
            {/* Page Header */}
            <View style={styles.pageHeader}>
              <Text style={styles.pageTitle}>Member Directory</Text>
            </View>

            {/* Search and Filter Bar */}
            <View
              style={[
                styles.searchFilterBar,
                isMobile && styles.searchFilterBarMobile,
              ]}
            >
              <View style={styles.searchContainer}>
                <Text style={styles.searchIcon}>🔍</Text>
                <TextInput
                  style={styles.searchInput}
                  placeholder="Search members by name or ID..."
                  placeholderTextColor="#666"
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                />
              </View>

              {!isMobile && (
                <TouchableOpacity
                  style={styles.filterBtn}
                  activeOpacity={0.7}
                >
                  <Text style={styles.filterIcon}>⚙️ Filters</Text>
                </TouchableOpacity>
              )}

              <TouchableOpacity
                style={styles.addBtn}
                onPress={handleAddMember}
                activeOpacity={0.8}
              >
                <Text style={styles.addBtnText}>👤 Add New Member</Text>
              </TouchableOpacity>
            </View>

            {/* Members Table */}
            {!isMobile && (
              <View style={styles.tableContainer}>
                <View style={styles.tableHeader}>
                  <Text style={[styles.columnHeader, { flex: 2 }]}>
                    MEMBER
                  </Text>
                  <Text style={[styles.columnHeader, { flex: 1 }]}>
                    STATUS
                  </Text>
                  <Text style={[styles.columnHeader, { flex: 1.5 }]}>
                    MEMBERSHIP TYPE
                  </Text>
                  <Text style={[styles.columnHeader, { flex: 1.2 }]}>
                    LAST VISIT
                  </Text>
                  <Text style={[styles.columnHeader, { flex: 0.8 }]}>
                    ACTIONS
                  </Text>
                </View>

                <FlatList
                  data={paginatedMembers}
                  renderItem={renderMemberRow}
                  keyExtractor={(item) => item.id.toString()}
                  scrollEnabled={false}
                />
              </View>
            )}

            {/* Members List for Mobile */}
            {isMobile && (
              <View style={styles.membersList}>
                <FlatList
                  data={paginatedMembers}
                  renderItem={renderMemberRow}
                  keyExtractor={(item) => item.id.toString()}
                  scrollEnabled={false}
                />
              </View>
            )}

            {/* Pagination */}
            {!isMobile && (
              <View style={styles.paginationContainer}>
                <Text style={styles.paginationText}>
                  Showing 1-10 of {filteredMembers.length} members
                </Text>
                <View style={styles.paginationButtons}>
                  <TouchableOpacity
                    onPress={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.paginationArrow}>←</Text>
                  </TouchableOpacity>

                  {Array.from({ length: totalPages }).map((_, index) => (
                    <TouchableOpacity
                      key={index + 1}
                      style={[
                        styles.pageBtnNumber,
                        currentPage === index + 1 && styles.pageBtnActive,
                      ]}
                      onPress={() => setCurrentPage(index + 1)}
                      activeOpacity={0.7}
                    >
                      <Text
                        style={[
                          styles.pageBtnText,
                          currentPage === index + 1 && styles.pageBtnTextActive,
                        ]}
                      >
                        {index + 1}
                      </Text>
                    </TouchableOpacity>
                  ))}

                  <TouchableOpacity
                    onPress={() =>
                      setCurrentPage(Math.min(totalPages, currentPage + 1))
                    }
                    disabled={currentPage === totalPages}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.paginationArrow}>→</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}

            {/* Stats Section */}
            <View style={styles.statsSection}>
              <FlatList
                data={MEMBERS_DATA.stats}
                renderItem={renderStatCard}
                keyExtractor={(item) => item.id.toString()}
                scrollEnabled={false}
                numColumns={isMobile ? 1 : 3}
              />
            </View>

            <View style={styles.spacing} />
          </ScrollView>
        </View>

        {/* Floating Action Button */}
        <TouchableOpacity
          style={styles.fab}
          onPress={handleAddMember}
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
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 2,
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
    marginBottom: 20,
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
  notificationIcon: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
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
    fontSize: 14,
    fontWeight: '800',
    color: '#00D9FF',
    letterSpacing: 2,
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
    marginBottom: 20,
    marginTop: 10,
  },
  pageTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFF',
  },
  searchFilterBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 24,
  },
  searchFilterBarMobile: {
    flexDirection: 'column',
    alignItems: 'stretch',
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a2332',
    borderRadius: 8,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#2a3548',
    height: 44,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 8,
    color: '#666',
  },
  searchInput: {
    flex: 1,
    height: '100%',
    color: '#FFF',
    fontSize: 13,
  },
  filterBtn: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: '#1a2332',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#2a3548',
  },
  filterIcon: {
    color: '#00D9FF',
    fontSize: 12,
    fontWeight: '600',
  },
  addBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#00D9FF',
    borderRadius: 8,
  },
  addBtnText: {
    color: '#0f1419',
    fontWeight: '700',
    fontSize: 12,
    letterSpacing: 0.5,
  },
  tableContainer: {
    backgroundColor: '#1a2332',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#2a3548',
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#242d3d',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#2a3548',
  },
  columnHeader: {
    fontSize: 10,
    fontWeight: '700',
    color: '#00D9FF',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  memberRow: {
    flexDirection: 'row',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#2a3548',
    alignItems: 'center',
  },
  memberRowAlternate: {
    backgroundColor: 'rgba(0, 217, 255, 0.02)',
  },
  memberNameCell: {
    flex: 2,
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
  memberId: {
    fontSize: 11,
    color: '#888',
    marginTop: 2,
  },
  memberCell: {
    flex: 1,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    alignSelf: 'flex-start',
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
  membershipText: {
    fontSize: 11,
    color: '#FFF',
    fontWeight: '500',
  },
  billingText: {
    fontSize: 10,
    color: '#888',
    marginTop: 2,
  },
  lastVisitText: {
    fontSize: 11,
    color: '#888',
  },
  actionsCell: {
    flex: 0.8,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  actionBtn: {
    paddingHorizontal: 8,
    paddingVertical: 6,
    backgroundColor: '#242d3d',
    borderRadius: 6,
  },
  actionIcon: {
    fontSize: 14,
  },
  membersList: {
    marginBottom: 24,
  },
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    marginBottom: 24,
  },
  paginationText: {
    fontSize: 12,
    color: '#888',
  },
  paginationButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  paginationArrow: {
    width: 40,
    height: 40,
    textAlign: 'center',
    paddingTop: 10,
    color: '#00D9FF',
    fontSize: 18,
    fontWeight: '700',
  },
  pageBtnNumber: {
    width: 40,
    height: 40,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#2a3548',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pageBtnActive: {
    backgroundColor: '#00D9FF',
    borderColor: '#00D9FF',
  },
  pageBtnText: {
    color: '#888',
    fontWeight: '600',
    fontSize: 12,
  },
  pageBtnTextActive: {
    color: '#0f1419',
  },
  statsSection: {
    marginTop: 30,
    marginBottom: 30,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#1a2332',
    padding: 20,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#2a3548',
  },
  statIcon: {
    fontSize: 28,
    marginBottom: 10,
  },
  statValue: {
    fontSize: 32,
    fontWeight: '800',
    color: '#FFF',
    marginBottom: 8,
  },
  statTitle: {
    fontSize: 12,
    color: '#888',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8,
  },
  statChange: {
    fontSize: 11,
    color: '#FFF',
    fontWeight: '500',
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

export default Members;
