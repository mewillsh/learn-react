import { Editor } from '@tinymce/tinymce-react';
import conf from '../conf/conf';
function TinyEditor({onChange,value}) {
    return (
        <Editor
            value={value || ''}
            apiKey={conf.tinyMce}
            init={{
                height: 500,
                menubar: true,
                plugins: [
                    'advlist', 'autolink', 'lists', 'link', 'image', 'charmap',
                    'anchor', 'searchreplace', 'visualblocks', 'code', 'fullscreen',
                    'insertdatetime', 'media', 'table', 'preview', 'help', 'wordcount',
                ],
                toolbar: 'undo redo | blocks | ' +
                    'bold italic forecolor | alignleft aligncenter ' +
                    'alignright alignjustify | bullist numlist outdent indent | ' +
                    'removeformat | help',
                content_style: 'body { font-family:Helvetica,Arial,sans-serif; font-size:14px }'
                
            }}
            onEditorChange={onChange}
        />
    )
}

export default TinyEditor