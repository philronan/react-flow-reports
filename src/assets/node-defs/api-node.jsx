import { useCallback } from 'react';

export function ApiNode(props) {
  const onChange = useCallback((evt) => {
    console.log(evt.target.value);
  }, []);
  const apiNodeEdit = useCallback((evt) => {
    props.data.uri = window.prompt('Request URI', 'https://example.com/v1/api/test');
    props.data.schema = window.prompt('Schema', 'https://example.com/v1/api/test');
  })
 
  return (
    <div className="react-flow__node react-flow__node-default nopan selectable draggable">
      <div>
        <label htmlFor="prop_edit_button">Data Source</label>
        <p className="subtitle">URI: {props.data.uri}<br />
        <button className="prop_edit_button" onClick={apiNodeEdit}>Edit</button></p>
      </div>
    </div>
  );
}
