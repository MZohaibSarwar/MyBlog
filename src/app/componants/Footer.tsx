const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-4 mt-8 oppacity-100 border-t border-gray-800">
      <div className="container mx-auto text-center">
        <p>&copy; {new Date().getFullYear()} MyBlog. All rights reserved.</p>
      </div>
    </footer>
  )
}
export default Footer
