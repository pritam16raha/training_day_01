type DynamicButtonProps = {
  text: string
  width?: string | number
  height?: string | number
  onClick?: () => void
}

const Button: React.FC<DynamicButtonProps> = ({
  text,
  width = '200px',
  height = '50px',
  onClick
}) => {
  return (
    <button
      onClick={onClick}
      style={{
        width,
        height,
        backgroundColor: '#444',
        color: '#fff',
        border: '1px solid #888',
        fontSize: '1rem',
        fontWeight: 'bold',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
      }}
      onMouseOver={(e) => (e.currentTarget.style.backgroundColor = '#555')}
      onMouseOut={(e) => (e.currentTarget.style.backgroundColor = '#444')}
    >
      {text}
    </button>
  )
}

export default Button
