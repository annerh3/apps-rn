import { View, Text, TextProps } from 'react-native'
import React, { Children } from 'react'
import { globalStyles } from '@/styles/global-styles';

interface Props extends TextProps{
    variant?: 'h1' | 'h2';
}

export default function ThemeText({children, variant = 'h2', ...rest} : Props) {
  return (
    <View >
      <Text style={[
        {color: 'white', fontFamily: 'SpaceGrotes'},
        variant === 'h1' && globalStyles.mainResult,
        variant === 'h2' && globalStyles.subResult,
      ]}  
      numberOfLines={1}
      adjustsFontSizeToFit
      >{children}</Text>
    </View>
  )
}