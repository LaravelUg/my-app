import { PRIMARY_COLOR, SECONDARY_COLOR } from '@/constants';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { Tabs } from 'expo-router';

export default function HomeLayout() {
    return <Tabs screenOptions={
        {
            headerShown: false,
            tabBarActiveTintColor: SECONDARY_COLOR,
            tabBarInactiveTintColor: '#8e8e93',
            tabBarStyle: {
                backgroundColor: PRIMARY_COLOR // Replace with your desired color
            },
        }
    }>
        <Tabs.Screen
            name='index'
            options={{
                tabBarLabel: 'Home',
                tabBarIcon: ({ focused, size, color }) => <Ionicons name={focused ? 'home' : 'home-outline'} size={size} color={color} />,
            }}
        />
        <Tabs.Screen
            name='profile'
            options={{
                tabBarLabel: 'Profile',
                tabBarIcon: ({ focused, size, color }) => <Ionicons name={focused ? 'person' : 'person-outline'} size={size} color={color} />,
            }}
        />
    </Tabs>
}