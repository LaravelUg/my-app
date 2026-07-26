import QuoteCard from '@/app/components/card'
import { getQuotes } from '@/app/services/quote-services'
import { useQuery } from '@tanstack/react-query'
import { ActivityIndicator, Text, View } from 'react-native'
import { FlatList } from 'react-native-gesture-handler'

export default function index() {
  const { data, isLoading, error, isError } = useQuery({
    queryKey: ['quotes'],
    queryFn: getQuotes
  })
  console.log(data?.quotes)
  return (
    <View>
      {isError && <Text>{error.message}</Text>}
      {isLoading ? <ActivityIndicator /> :
        <FlatList
          data={data.quotes}
          renderItem={({item,index}) => <QuoteCard key={index} quote={item.quote} author={item.author} />}
        />

      }
    </View>
  )
}