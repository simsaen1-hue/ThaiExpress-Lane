"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { restaurants, type MenuItem, type MenuCategory, type MenuCategoryName } from "@/lib/data";
import Image from "next/image";
import { MoreHorizontal, PlusCircle } from "lucide-react";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const restaurantSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  address: z.string().min(10, "Address is too short."),
  description: z.string().max(200, "Description is too long."),
});

const menuItemSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters."),
    price: z.coerce.number().positive("Price must be a positive number."),
    description: z.string().max(100, "Description is too long."),
    category: z.enum(['Appetizers', 'Main Courses', 'Desserts', 'Drinks']),
})

const myRestaurant = restaurants[0];
const menuCategories: MenuCategoryName[] = ['Appetizers', 'Main Courses', 'Desserts', 'Drinks'];

export default function RestaurantPage() {
    const { toast } = useToast();
    const [restaurantData, setRestaurantData] = useState(myRestaurant);
    const [menuItems, setMenuItems] = useState(myRestaurant.menu.flatMap(cat => cat.items));

    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isAlertOpen, setIsAlertOpen] = useState(false);
    const [activeItem, setActiveItem] = useState<MenuItem | null>(null);

    const restaurantForm = useForm<z.infer<typeof restaurantSchema>>({
        resolver: zodResolver(restaurantSchema),
        defaultValues: {
            name: restaurantData.name,
            address: "123 Thai St, Foodville",
            description: "Authentic Thai cuisine in the heart of the city.",
        },
    });

    const menuItemForm = useForm<z.infer<typeof menuItemSchema>>({
        resolver: zodResolver(menuItemSchema),
    });

    const onRestaurantSubmit = (values: z.infer<typeof restaurantSchema>) => {
        setRestaurantData(prev => ({...prev, ...values}));
        toast({
            title: "Restaurant Updated",
            description: "Your restaurant information has been saved.",
        });
    };
    
    const handleAddNew = () => {
        setActiveItem(null);
        menuItemForm.reset({ name: '', price: 0, description: '', category: 'Main Courses'});
        setIsFormOpen(true);
    };
    
    const handleEdit = (item: MenuItem) => {
        setActiveItem(item);
        menuItemForm.reset(item);
        setIsFormOpen(true);
    };

    const handleDelete = (item: MenuItem) => {
        setActiveItem(item);
        setIsAlertOpen(true);
    };

    const confirmDelete = () => {
        if (!activeItem) return;
        setMenuItems(prev => prev.filter(item => item.id !== activeItem.id));
        toast({
            title: "Item Deleted",
            description: `${activeItem.name} has been removed from the menu.`,
            variant: "destructive"
        });
        setIsAlertOpen(false);
        setActiveItem(null);
    };

    const onMenuItemSubmit = (values: z.infer<typeof menuItemSchema>) => {
        if (activeItem) { // Editing
            setMenuItems(prev => prev.map(item => item.id === activeItem.id ? { ...item, ...values } : item));
            toast({ title: "Item Updated", description: `${values.name} has been saved.` });
        } else { // Adding
            const newItem: MenuItem = { 
                ...values, 
                id: `item-${Date.now()}`,
                image: PlaceHolderImages.find(img => img.id === 'menu-pad-thai') || PlaceHolderImages[0], // Default image
            };
            setMenuItems(prev => [...prev, newItem]);
            toast({ title: "Item Added", description: `${newItem.name} has been added to the menu.` });
        }
        setIsFormOpen(false);
        setActiveItem(null);
    }

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold tracking-tight">Manage Restaurant</h1>
      <Tabs defaultValue="menu" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="info">Restaurant Info</TabsTrigger>
          <TabsTrigger value="menu">Menu Items</TabsTrigger>
        </TabsList>
        <TabsContent value="info">
          <Card>
            <Form {...restaurantForm}>
              <form onSubmit={restaurantForm.handleSubmit(onRestaurantSubmit)}>
                <CardHeader>
                  <CardTitle>Restaurant Information</CardTitle>
                  <CardDescription>
                    Update your restaurant's profile information.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <FormField
                    control={restaurantForm.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Restaurant Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Baan Thai" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={restaurantForm.control}
                    name="address"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Address</FormLabel>
                        <FormControl>
                          <Input placeholder="123 Main St" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={restaurantForm.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Description</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Tell customers about your restaurant"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
                <CardFooter>
                  <Button type="submit">Save Changes</Button>
                </CardFooter>
              </form>
            </Form>
          </Card>
        </TabsContent>
        <TabsContent value="menu">
           <Card>
                <CardHeader className="flex-row items-center justify-between">
                    <div>
                        <CardTitle>Menu</CardTitle>
                        <CardDescription>Manage your restaurant's menu items.</CardDescription>
                    </div>
                    <Button onClick={handleAddNew}><PlusCircle className="mr-2 h-4 w-4" /> Add New Item</Button>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="hidden w-[100px] sm:table-cell">Image</TableHead>
                                <TableHead>Name</TableHead>
                                <TableHead>Category</TableHead>
                                <TableHead className="text-right">Price</TableHead>
                                <TableHead><span className="sr-only">Actions</span></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {menuItems.map((item: MenuItem) => (
                                <TableRow key={item.id}>
                                    <TableCell className="hidden sm:table-cell">
                                        <Image src={item.image.imageUrl} alt={item.name} width={64} height={64} className="rounded-md object-cover"/>
                                    </TableCell>
                                    <TableCell className="font-medium">{item.name}</TableCell>
                                    <TableCell className="hidden md:table-cell">{item.category}</TableCell>
                                    <TableCell className="text-right">฿{item.price}</TableCell>
                                    <TableCell>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" className="h-8 w-8 p-0 float-right">
                                                    <span className="sr-only">Open menu</span>
                                                    <MoreHorizontal className="h-4 w-4"/>
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem onClick={() => handleEdit(item)}>Edit</DropdownMenuItem>
                                                <DropdownMenuSeparator/>
                                                <DropdownMenuItem className="text-destructive" onClick={() => handleDelete(item)}>Delete</DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
           </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="sm:max-w-[425px]">
            <Form {...menuItemForm}>
                <form onSubmit={menuItemForm.handleSubmit(onMenuItemSubmit)}>
                    <DialogHeader>
                        <DialogTitle>{activeItem ? 'Edit Menu Item' : 'Add New Menu Item'}</DialogTitle>
                        <DialogDescription>
                            {activeItem ? 'Update the details of your menu item.' : 'Fill in the details for the new menu item.'}
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <FormField control={menuItemForm.control} name="name" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Name</FormLabel>
                                <FormControl><Input {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )}/>
                        <FormField control={menuItemForm.control} name="description" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Description</FormLabel>
                                <FormControl><Textarea {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )}/>
                        <FormField control={menuItemForm.control} name="price" render={({ field }) => (
                             <FormItem>
                                <FormLabel>Price (฿)</FormLabel>
                                <FormControl><Input type="number" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )}/>
                        <FormField control={menuItemForm.control} name="category" render={({ field }) => (
                             <FormItem>
                                <FormLabel>Category</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select a category" />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        {menuCategories.map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}/>
                    </div>
                    <DialogFooter>
                        <Button type="submit">Save changes</Button>
                    </DialogFooter>
                </form>
            </Form>
        </DialogContent>
      </Dialog>
      
      <AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
        <AlertDialogContent>
            <AlertDialogHeader>
                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete the menu item
                    "{activeItem?.name}".
                </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
                <AlertDialogCancel onClick={() => setActiveItem(null)}>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={confirmDelete} className="bg-destructive hover:bg-destructive/90">Delete</AlertDialogAction>
            </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
