import { PRIMARY_COLOR, SECONDARY_COLOR } from '@/constants';
import { Drawer } from 'expo-router/drawer';
export default function AppLayout() {
    return <Drawer 
    screenOptions={{
        drawerStyle: {
          backgroundColor:PRIMARY_COLOR, // Replace with your desired color
          width: 280,
        },
        headerStyle: {
          backgroundColor:PRIMARY_COLOR, 
        },
        headerTintColor: '#ffffff',
        drawerActiveTintColor:SECONDARY_COLOR,
        drawerInactiveTintColor: '#fff',
    }}
    >
        <Drawer.Screen
            name='(tabs)' // This is the name of the page and must match the url from root
            options={{
                drawerLabel: 'Home',
                title: 'Home',
                
            }}
        />
        <Drawer.Screen
            name='favorite' // This is the name of the page and must match the url from root
            options={{
                drawerLabel: 'Favorite',
                title: 'Favorite',
            }}
        />


    </Drawer>
}