import { View, Text } from 'react-native'
import React from 'react'
import { Stack } from 'expo-router'
import {
    useQuery,
    useMutation,
    useQueryClient,
    QueryClient,
    QueryClientProvider,
} from '@tanstack/react-query'
// Create a client
const queryClient = new QueryClient()
export default function RootLayout() {
    return (
        <QueryClientProvider client={queryClient}>
            <Stack screenOptions={{
                headerShown: false
            }}>
                <Stack.Screen name='(app)' />
            </Stack>
        </QueryClientProvider >
    )
}