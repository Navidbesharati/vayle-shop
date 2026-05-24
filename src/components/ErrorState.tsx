const ErrorState = ({ message }: { message: string }) => {
  return (
    <div className="py-16 text-center font-medium text-red-500">
      {message}
    </div>
  );
};

export default ErrorState;
