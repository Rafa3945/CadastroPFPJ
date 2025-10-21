//class component
import React from 'react';
export default class Label extends React.Component{

  render(){
    return(    //O que vai ser retornado visualmente 
      <>
     {this.props.texto}
      </>
    );
  }

}