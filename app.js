const Person = props => {
    return React.createElement('div', {}, [
        React.createElement('h1', {key:1}, props.name),
        React.createElement('p', {key:2}, props.occupation),

    ]);
}

const App = () => {
    return React.createElement("div", {}, [ //element, props, child
        React.createElement(
            "h1", 
            {key:'3', className:'title'}, 
            'React IS rendered'
        ),
        React.createElement(
            Person, 
            {key:'4', name:'Juan Carlos', occupation:'Developer'}, 
            null
        ),
        React.createElement(
            Person, 
            {key:'5', name:'Kristine', occupation:'Team Lead'}, 
            null
        ),
        React.createElement(
            Person,
            {key:'6', name:'Jarome', occupation:'Store Manager'}, 
            null
        )
    ]);
}

// ReactDOM.render(
//     React.createElement(App),
//     document.getElementById('root')
// );

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  React.createElement(App, {}, [])
);


