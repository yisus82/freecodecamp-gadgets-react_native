import { supabase } from '@/lib/supabase';
import { useAuth } from '@/providers/AuthProvider';
import { useCartStore } from '@/store/cart-store';
import { Lucide } from '@react-native-vector-icons/lucide';
import { Link, router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useToast } from 'react-native-toast-notifications';
import Avatar from './Avatar';

const Header = () => {
  const { getItemCount } = useCartStore();
  const toast = useToast();
  const { user } = useAuth();

  if (!user) {
    toast.show('User not found. Please log in again.', {
      type: 'error',
      placement: 'center',
      duration: 1500,
    });
    router.replace('/auth');
    return null;
  }

  const handleSignOut = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      toast.show(`Error signing in: ${error.message}`, {
        type: 'error',
        placement: 'center',
        duration: 1500,
      });
      return;
    }

    toast.show('Signed out successfully', {
      type: 'success',
      placement: 'center',
      duration: 1500,
    });

    router.replace('/auth');
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerLeft}>
        <Avatar
          imageUrl={user?.avatar_url || 'https://randomuser.me/api/portraits/lego/1.jpg'}
          username={user?.email || 'Anonymous'}
        />
      </View>
      <View style={styles.headerRight}>
        <Link style={styles.cartContainer} href='/cart' asChild>
          <Pressable>
            {({ pressed }) => (
              <View>
                <Lucide
                  name='shopping-cart'
                  size={25}
                  color='gray'
                  style={{ marginRight: 15, opacity: pressed ? 0.5 : 1 }}
                />
                <View style={styles.badgeContainer}>
                  <Text style={styles.badgeText}>{getItemCount()}</Text>
                </View>
              </View>
            )}
          </Pressable>
        </Link>
        <Pressable style={styles.signOutButton} onPress={handleSignOut}>
          {({ pressed }) => (
            <View>
              <Lucide name='log-out' size={25} color='red' style={{ opacity: pressed ? 0.5 : 1 }} />
            </View>
          )}
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cartContainer: {
    padding: 10,
  },
  badgeContainer: {
    position: 'absolute',
    top: -5,
    right: 10,
    backgroundColor: '#1BC464',
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  signOutButton: {
    padding: 10,
  },
});

export default Header;
