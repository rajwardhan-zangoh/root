interface LoadingSpinnerProps {
  size?: number
}

const LoadingSpinner = ({ size = 20 }: LoadingSpinnerProps) => {
  return (
    <div
      className="inline-block animate-spin rounded-full border-2 border-white border-t-transparent"
      style={{ width: size, height: size }}
    />
  )
}

export default LoadingSpinner
